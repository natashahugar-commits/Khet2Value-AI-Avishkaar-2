import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Mic,
  MicOff,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  SlidersHorizontal,
  ShieldAlert,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { LanguageCode, ValuePathway, WastePassport } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import {
  generateLocalFallbackPassport,
  PATHWAY_BRIQUETTE_IMAGE,
  PATHWAY_COMPOST_IMAGE,
  PATHWAY_MUSHROOM_IMAGE,
  SAMPLE_RICE_STRAW_IMAGE,
} from '../data/demoAndCatalog';
import { getBcp47ForLang, getSpeechRecognitionCtor } from '../utils/speech';

interface WastePassportWorkspaceProps {
  language: LanguageCode;
  activePassport: WastePassport;
  samplePassport: WastePassport;
  userPassports: WastePassport[];
  onSelectPassport: (passport: WastePassport) => void;
  onSaveNewPassport: (passport: WastePassport) => void;
  onSimulatePathway: (pathway: ValuePathway, passport: WastePassport) => void;
  aiConfigured: boolean | null;
}

type PathwayFilter = 'all' | 'low-investment' | 'low-complexity' | 'high-potential';

export const WastePassportWorkspace: React.FC<WastePassportWorkspaceProps> = ({
  language,
  activePassport,
  samplePassport,
  userPassports,
  onSelectPassport,
  onSaveNewPassport,
  onSimulatePathway,
  aiConfigured,
}) => {
  const t = TRANSLATIONS[language];
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const prevDefaultsRef = useRef(t.passport.defaults);

  const [material, setMaterial] = useState(t.passport.defaults.material);
  const [quantityKg, setQuantityKg] = useState('500');
  const [moistureKey, setMoistureKey] = useState<'dry' | 'semiDry' | 'wet'>('dry');
  const [location, setLocation] = useState(t.passport.defaults.location);
  const [equipment, setEquipment] = useState(t.passport.defaults.equipment);
  const [budgetInr, setBudgetInr] = useState('15000');
  const [scaleKey, setScaleKey] = useState<'farm' | 'shg' | 'fpo'>('shg');

  // If the user has not customized the default prefilled form strings, seamlessly localize them when language changes; preserve any custom user edits!
  useEffect(() => {
    const prev = prevDefaultsRef.current;
    const next = t.passport.defaults;
    if (material === prev.material) setMaterial(next.material);
    if (location === prev.location) setLocation(next.location);
    if (equipment === prev.equipment) setEquipment(next.equipment);
    prevDefaultsRef.current = next;
  }, [language, t.passport.defaults, material, location, equipment]);

  const [previewUrl, setPreviewUrl] = useState<string | undefined>(undefined);
  const [imageBase64, setImageBase64] = useState<string>('');
  const [imageMimeType, setImageMimeType] = useState<string>('');

  const [isGenerating, setIsGenerating] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [listeningField, setListeningField] = useState<string | null>(null);

  const [pathwayFilter, setPathwayFilter] = useState<PathwayFilter>('all');
  const [selectedCompareIds, setSelectedCompareIds] = useState<string[]>([]);

  const kgUnit = language === 'kn' ? 'ಕೆಜಿ' : language === 'hi' ? 'किग्रा' : 'kg';
  const moistureLabelValue = t.passport.moistureOptions[moistureKey];
  const scaleLabelValue = t.passport.scaleOptions[scaleKey];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setFormError(t.passport.errImageMime);
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setFormError(t.passport.errImageSize);
      return;
    }

    setFormError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      setPreviewUrl(result);
      const base64Part = result.split(',')[1] || '';
      setImageBase64(base64Part);
      setImageMimeType(file.type);
    };
    reader.readAsDataURL(file);
  };

  const handleVoiceDictation = (field: 'material' | 'location' | 'equipment') => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setFormError(t.passport.errVoiceUnsupported);
      return;
    }
    try {
      const rec = new Ctor();
      rec.lang = getBcp47ForLang(language);
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      setListeningField(field);
      rec.onresult = (evt) => {
        const text = evt.results?.[0]?.[0]?.transcript?.trim();
        if (text) {
          if (field === 'material') setMaterial(text);
          if (field === 'location') setLocation(text);
          if (field === 'equipment') setEquipment(text);
        }
        setListeningField(null);
      };
      rec.onerror = () => {
        setListeningField(null);
        setFormError(t.passport.errVoiceCapture);
      };
      rec.onend = () => setListeningField(null);
      rec.start();
    } catch {
      setListeningField(null);
      setFormError(t.passport.errMicStart);
    }
  };

  const handleCreatePassport = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setStatusMessage(null);

    const qty = Number(quantityKg);
    const budget = Number(budgetInr);

    if (!material.trim() && !imageBase64) {
      setFormError(t.passport.errMaterialOrPhoto);
      return;
    }
    if (!Number.isFinite(qty) || qty <= 0) {
      setFormError(t.passport.errQtyInvalid);
      return;
    }
    if (!Number.isFinite(budget) || budget < 0) {
      setFormError(t.passport.errBudgetInvalid);
      return;
    }

    setIsGenerating(true);

    try {
      const res = await fetch('/api/passport/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          material: material.trim(),
          quantityKg: qty,
          moisture: moistureLabelValue,
          location: location.trim(),
          equipment: equipment.trim(),
          budgetInr: budget,
          scale: scaleLabelValue,
          imageBase64: imageBase64 || undefined,
          imageMimeType: imageMimeType || undefined,
          language,
        }),
      });

      const data = await res.json();
      if (res.ok && data.analysis) {
        const a = data.analysis;
        const locParts = location.split(',').map((s) => s.trim());
        const mappedPathways: ValuePathway[] = Array.isArray(a.pathways)
          ? a.pathways.map((p: Partial<ValuePathway>, idx: number) => ({
              id: p.id || `ai-pw-${Date.now()}-${idx}`,
              title: p.title || `${t.passport.engineTitle} ${idx + 1}`,
              category: p.category || '',
              imageUrl:
                idx === 0
                  ? PATHWAY_MUSHROOM_IMAGE
                  : idx === 1
                  ? PATHWAY_BRIQUETTE_IMAGE
                  : PATHWAY_COMPOST_IMAGE,
              suitabilityScore: Math.max(10, Math.min(98, Number(p.suitabilityScore) || 75)),
              suitabilityReason: p.suitabilityReason || '',
              whyItSuits: p.whyItSuits || '',
              requiredEquipment: p.requiredEquipment || equipment,
              requiredSkills: p.requiredSkills || '',
              complexity:
                p.complexity === 'Low' || p.complexity === 'Medium' || p.complexity === 'High'
                  ? p.complexity
                  : 'Medium',
              setupCostInr: Number(p.setupCostInr) || 3500,
              processingNotes: p.processingNotes || '',
              expectedYieldRatio: Number(p.expectedYieldRatio) || 0.65,
              illustrativePricePerKgInr: Number(p.illustrativePricePerKgInr) || 15,
              illustrativeCollectionCostInr: Number(p.illustrativeCollectionCostInr) || 500,
              illustrativeProcessingCostInr: Number(p.illustrativeProcessingCostInr) || 1500,
              illustrativePackagingCostInr: Number(p.illustrativePackagingCostInr) || 500,
              safetyAndEnvironment: p.safetyAndEnvironment || '',
              localFacilityNote: p.localFacilityNote || '',
            }))
          : [];

        const newPassport: WastePassport = {
          id: `passport-${Date.now()}`,
          batchCode: `K2V-${Math.floor(1000 + Math.random() * 9000)}`,
          createdAt: new Date().toISOString(),
          isSample: false,
          materialName: a.identifiedMaterial || material.trim(),
          quantityKg: qty,
          moistureCondition: moistureLabelValue,
          location: location.trim(),
          district: locParts[0] || location.trim(),
          state: locParts[1] || '',
          availableEquipment: equipment.trim(),
          budgetInr: budget,
          preferredScale: scaleLabelValue,
          imageUrl: previewUrl,
          aiPowered: true,
          visualHypothesis: a.visualObservation || '',
          characteristicsHypothesis: a.characteristicsHypothesis || '',
          uncertaintyNote: a.uncertaintyNote || t.disclaimers.aiHypothesisNote,
          storageAndHandling: Array.isArray(a.storageAndHandling) ? a.storageAndHandling : [],
          recommendedNextSteps: Array.isArray(a.recommendedNextSteps) ? a.recommendedNextSteps : [],
          localOpportunityNote: a.localOpportunityNote || '',
          pathways:
            mappedPathways.length > 0
              ? mappedPathways
              : generateLocalFallbackPassport(
                  {
                    material: material.trim(),
                    quantityKg: qty,
                    moisture: moistureLabelValue,
                    location: location.trim(),
                    equipment: equipment.trim(),
                    budgetInr: budget,
                    scale: scaleLabelValue,
                    imageUrl: previewUrl,
                  },
                  language
                ).pathways,
        };

        onSaveNewPassport(newPassport);
        setStatusMessage(`${t.passport.statusSavedLivePrefix} ${newPassport.batchCode}`);
        setIsGenerating(false);
        return;
      }

      const fallback = generateLocalFallbackPassport(
        {
          material: material.trim() || t.passport.defaults.material,
          quantityKg: qty,
          moisture: moistureLabelValue,
          location: location.trim(),
          equipment: equipment.trim(),
          budgetInr: budget,
          scale: scaleLabelValue,
          imageUrl: previewUrl,
        },
        language
      );
      onSaveNewPassport(fallback);
      setStatusMessage(
        `${t.passport.statusSavedOfflinePrefix} ${fallback.batchCode} (${data.error || t.passport.statusSavedOfflineReasonDefault})`
      );
    } catch {
      const fallback = generateLocalFallbackPassport(
        {
          material: material.trim() || t.passport.defaults.material,
          quantityKg: qty,
          moisture: moistureLabelValue,
          location: location.trim(),
          equipment: equipment.trim(),
          budgetInr: budget,
          scale: scaleLabelValue,
          imageUrl: previewUrl,
        },
        language
      );
      onSaveNewPassport(fallback);
      setStatusMessage(`${t.passport.statusSavedOfflinePrefix} ${fallback.batchCode}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const filteredPathways = activePassport.pathways.filter((pw) => {
    if (pathwayFilter === 'low-investment') return pw.setupCostInr <= 5000;
    if (pathwayFilter === 'low-complexity') return pw.complexity === 'Low';
    if (pathwayFilter === 'high-potential') {
      const estRev = activePassport.quantityKg * pw.expectedYieldRatio * pw.illustrativePricePerKgInr;
      return estRev >= 5000;
    }
    return true;
  });

  const toggleCompare = (id: string) => {
    setSelectedCompareIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id].slice(-3)
    );
  };

  const comparedPathways = activePassport.pathways.filter((p) =>
    selectedCompareIds.includes(p.id)
  );

  return (
    <div className="space-y-10 pb-16">
      {/* Page Title & Batch Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17231B] dark:text-[#ECF2EC]">
            {t.passport.pageTitle}
          </h1>
          <p className="text-sm text-[#4A5A4F] dark:text-[#9CB0A2] mt-1">
            {t.passport.pageSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectPassport(samplePassport)}
            className={`px-3 py-2 min-h-[38px] rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              activePassport.id === samplePassport.id
                ? 'bg-[#D49A2A]/20 border-[#D49A2A] text-[#6D4705] dark:text-[#F4CB73]'
                : 'bg-white dark:bg-[#142119] border-[#17231B]/12 dark:border-white/12 text-[#4A5A4F] dark:text-[#9CB0A2]'
            }`}
          >
            {t.passport.sampleBtnPrefix}: {samplePassport.batchCode} ({samplePassport.quantityKg} {kgUnit} {samplePassport.materialName})
          </button>

          {userPassports.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectPassport(p)}
              className={`px-3 py-2 min-h-[38px] rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                activePassport.id === p.id
                  ? 'bg-[#1B4D3E] border-[#1B4D3E] text-white dark:bg-[#2A6F59]'
                  : 'bg-white dark:bg-[#142119] border-[#17231B]/12 dark:border-white/12 text-[#4A5A4F] dark:text-[#9CB0A2]'
              }`}
            >
              {p.batchCode} · {p.materialName}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Left Form / Right Generated Passport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleCreatePassport}
          className="lg:col-span-5 rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">{t.passport.formTitle}</h2>
            <span className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">
              {aiConfigured ? t.passport.liveReady : t.passport.offlineReady}
            </span>
          </div>

          {formError && (
            <div className="p-3 rounded-lg bg-[#B85335]/12 border border-[#B85335]/25 text-xs text-[#8F351B] dark:text-[#F09A81]">
              {formError}
            </div>
          )}

          {statusMessage && (
            <div className="p-3 rounded-lg bg-[#1B4D3E]/10 dark:bg-[#2A6F59]/25 border border-[#1B4D3E]/25 text-xs text-[#1B4D3E] dark:text-[#A3D9B1] flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* Photo Upload */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[#4A5A4F] dark:text-[#C4D3C8]">
              {t.passport.photoLabel}
            </label>
            <div className="flex items-center gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg border border-[#17231B]/15 dark:border-white/15 bg-[#F8F6F1] dark:bg-[#0D1611] hover:bg-black/5 dark:hover:bg-white/5 text-xs font-semibold cursor-pointer"
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>{previewUrl ? t.passport.replacePhoto : t.passport.uploadPhoto}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPreviewUrl(SAMPLE_RICE_STRAW_IMAGE);
                  setMaterial(t.passport.defaults.material);
                  setQuantityKg('500');
                  setMoistureKey('dry');
                  setImageBase64('');
                }}
                className="text-xs font-medium text-[#1B4D3E] dark:text-[#A3D9B1] hover:underline cursor-pointer"
              >
                {t.passport.useSamplePhoto}
              </button>
            </div>
            {previewUrl && (
              <div className="relative h-36 rounded-xl overflow-hidden border border-[#17231B]/10 dark:border-white/10">
                <img
                  src={previewUrl}
                  alt={t.passport.photoPreviewAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Material + Voice Dictation */}
          <div className="space-y-1.5">
            <label htmlFor="wp-material" className="block text-xs font-semibold text-[#4A5A4F] dark:text-[#C4D3C8]">
              {t.passport.materialLabel}
            </label>
            <div className="flex gap-2">
              <input
                id="wp-material"
                type="text"
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                placeholder={t.passport.materialPlaceholder}
                className="flex-1 min-w-0 px-3.5 py-2.5 min-h-[42px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm"
              />
              <button
                type="button"
                onClick={() => handleVoiceDictation('material')}
                aria-label={t.passport.dictateMaterialAria}
                title={t.passport.dictateMaterialAria}
                className={`px-3 min-h-[42px] rounded-lg border cursor-pointer ${
                  listeningField === 'material'
                    ? 'bg-[#B85335] text-white border-[#B85335]'
                    : 'border-[#17231B]/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                {listeningField === 'material' ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="wp-qty" className="block text-xs font-semibold text-[#4A5A4F] dark:text-[#C4D3C8]">
                {t.passport.qtyLabel}
              </label>
              <input
                id="wp-qty"
                type="number"
                min={1}
                value={quantityKg}
                onChange={(e) => setQuantityKg(e.target.value)}
                className="w-full px-3.5 py-2.5 min-h-[42px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="wp-moisture" className="block text-xs font-semibold text-[#4A5A4F] dark:text-[#C4D3C8]">
                {t.passport.moistureLabel}
              </label>
              <select
                id="wp-moisture"
                value={moistureKey}
                onChange={(e) => setMoistureKey(e.target.value as 'dry' | 'semiDry' | 'wet')}
                className="w-full px-3 py-2.5 min-h-[42px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm"
              >
                <option value="dry">{t.passport.moistureOptions.dry}</option>
                <option value="semiDry">{t.passport.moistureOptions.semiDry}</option>
                <option value="wet">{t.passport.moistureOptions.wet}</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="wp-location" className="block text-xs font-semibold text-[#4A5A4F] dark:text-[#C4D3C8]">
              {t.passport.locationLabel}
            </label>
            <div className="flex gap-2">
              <input
                id="wp-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={t.passport.locationPlaceholder}
                className="flex-1 min-w-0 px-3.5 py-2.5 min-h-[42px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm"
              />
              <button
                type="button"
                onClick={() => handleVoiceDictation('location')}
                aria-label={t.passport.dictateLocationAria}
                title={t.passport.dictateLocationAria}
                className={`px-3 min-h-[42px] rounded-lg border cursor-pointer ${
                  listeningField === 'location'
                    ? 'bg-[#B85335] text-white border-[#B85335]'
                    : 'border-[#17231B]/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                {listeningField === 'location' ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="wp-equipment" className="block text-xs font-semibold text-[#4A5A4F] dark:text-[#C4D3C8]">
              {t.passport.equipmentLabel}
            </label>
            <input
              id="wp-equipment"
              type="text"
              value={equipment}
              onChange={(e) => setEquipment(e.target.value)}
              placeholder={t.passport.equipmentPlaceholder}
              className="w-full px-3.5 py-2.5 min-h-[42px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="wp-budget" className="block text-xs font-semibold text-[#4A5A4F] dark:text-[#C4D3C8]">
                {t.passport.budgetLabel}
              </label>
              <input
                id="wp-budget"
                type="number"
                min={0}
                value={budgetInr}
                onChange={(e) => setBudgetInr(e.target.value)}
                className="w-full px-3.5 py-2.5 min-h-[42px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="wp-scale" className="block text-xs font-semibold text-[#4A5A4F] dark:text-[#C4D3C8]">
                {t.passport.scaleLabel}
              </label>
              <select
                id="wp-scale"
                value={scaleKey}
                onChange={(e) => setScaleKey(e.target.value as 'farm' | 'shg' | 'fpo')}
                className="w-full px-3 py-2.5 min-h-[42px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm"
              >
                <option value="farm">{t.passport.scaleOptions.farm}</option>
                <option value="shg">{t.passport.scaleOptions.shg}</option>
                <option value="fpo">{t.passport.scaleOptions.fpo}</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={isGenerating}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] rounded-xl bg-[#1B4D3E] hover:bg-[#153D31] dark:bg-[#2A6F59] text-white font-semibold text-sm cursor-pointer disabled:opacity-60 transition-colors"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>{t.passport.generatingBtn}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>{t.cta.createPassport}</span>
              </>
            )}
          </button>
        </form>

        {/* Right: Structured Waste Passport */}
        <div className="lg:col-span-7 rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] overflow-hidden">
          <div className="px-6 py-5 border-b border-[#17231B]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#6B7A70] dark:text-[#9CB0A2]">
                {activePassport.isSample ? t.disclaimers.sampleTag : t.disclaimers.userTag} ·{' '}
                <span className="font-mono">{activePassport.batchCode}</span>
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold mt-0.5">
                {activePassport.materialName} —{' '}
                <span className="tabular-nums">{activePassport.quantityKg.toLocaleString('en-IN')} {kgUnit}</span>
              </h2>
            </div>
            <div className="text-right text-xs text-[#4A5A4F] dark:text-[#9CB0A2]">
              <p className="font-medium text-[#17231B] dark:text-[#ECF2EC]">{activePassport.location}</p>
              <p>{activePassport.moistureCondition} · {activePassport.preferredScale}</p>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* Image + Visual Hypothesis */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
              {activePassport.imageUrl && (
                <div className="sm:col-span-5 rounded-xl overflow-hidden border border-[#17231B]/10 dark:border-white/10 h-44 bg-[#F2EFE7] dark:bg-[#0D1611]">
                  <img
                    src={activePassport.imageUrl}
                    alt={activePassport.materialName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className={`${activePassport.imageUrl ? 'sm:col-span-7' : 'sm:col-span-12'} space-y-3`}>
                <div>
                  <h3 className="text-xs font-semibold text-[#6B7A70] dark:text-[#9CB0A2]">
                    {activePassport.aiPowered ? t.passport.visualHeadingAi : t.passport.visualHeadingFallback}
                  </h3>
                  <p className="text-sm text-[#17231B] dark:text-[#ECF2EC] leading-relaxed mt-1">
                    {activePassport.visualHypothesis}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-[#6B7A70] dark:text-[#9CB0A2]">
                    {t.passport.characteristicsHeading}
                  </h3>
                  <p className="text-sm text-[#4A5A4F] dark:text-[#B5C6BA] leading-relaxed mt-1">
                    {activePassport.characteristicsHypothesis}
                  </p>
                </div>
              </div>
            </div>

            {/* Scientific Honesty / Uncertainty Banner */}
            <div className="p-4 rounded-xl bg-[#D49A2A]/12 border border-[#D49A2A]/30 flex items-start gap-3">
              <AlertTriangle className="w-4 h-4 text-[#8A5A08] dark:text-[#F4CB73] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs text-[#6D4705] dark:text-[#F4CB73] leading-relaxed">
                <strong className="font-semibold">{t.passport.verificationBoundaryLabel} </strong>
                {activePassport.uncertaintyNote} {t.disclaimers.aiHypothesisNote}
              </div>
            </div>

            {/* Storage & Recommended Next Steps */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-[#17231B]/8 dark:border-white/8">
              <div>
                <h3 className="text-sm font-bold text-[#17231B] dark:text-[#ECF2EC] mb-2">
                  {t.passport.storageHeading}
                </h3>
                <ul className="space-y-1.5 text-sm text-[#4A5A4F] dark:text-[#B5C6BA] list-disc pl-4">
                  {activePassport.storageAndHandling.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#17231B] dark:text-[#ECF2EC] mb-2">
                  {t.passport.nextStepsHeading}
                </h3>
                <ul className="space-y-1.5 text-sm text-[#4A5A4F] dark:text-[#B5C6BA] list-disc pl-4">
                  {activePassport.recommendedNextSteps.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 border-t border-[#17231B]/8 dark:border-white/8 text-xs text-[#4A5A4F] dark:text-[#9CB0A2]">
              <strong className="text-[#17231B] dark:text-[#ECF2EC]">{t.passport.regionalContextLabel} </strong>
              {activePassport.localOpportunityNote}
            </div>
          </div>
        </div>
      </div>

      {/* VALUE PATHWAY INTELLIGENCE ENGINE */}
      <section className="space-y-5 pt-4 border-t border-[#17231B]/10 dark:border-white/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#17231B] dark:text-[#ECF2EC]">
              {t.passport.engineTitle}
            </h2>
            <p className="text-sm text-[#4A5A4F] dark:text-[#9CB0A2]">
              {t.passport.engineSubtitlePrefix} {activePassport.quantityKg} {kgUnit} {t.passport.engineSubtitleMid} {activePassport.materialName} ({activePassport.moistureCondition}).
            </p>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-lg bg-[#E9E4D8] dark:bg-[#17261D] overflow-x-auto">
            <SlidersHorizontal className="w-3.5 h-3.5 mx-2 text-[#4A5A4F] dark:text-[#9CB0A2] shrink-0" aria-hidden="true" />
            {(
              [
                { id: 'all', label: t.passport.filters.all },
                { id: 'low-investment', label: t.passport.filters.lowInvestment },
                { id: 'low-complexity', label: t.passport.filters.lowComplexity },
                { id: 'high-potential', label: t.passport.filters.highPotential },
              ] as { id: PathwayFilter; label: string }[]
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setPathwayFilter(f.id)}
                className={`px-3 py-1.5 min-h-[34px] rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  pathwayFilter === f.id
                    ? 'bg-white dark:bg-[#273D30] text-[#17231B] dark:text-white shadow-xs'
                    : 'text-[#4A5A4F] dark:text-[#9CB0A2] hover:text-[#17231B] dark:hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {filteredPathways.length === 0 ? (
          <div className="rounded-2xl border border-[#17231B]/10 dark:border-white/10 bg-white dark:bg-[#142119] p-8 text-center space-y-3">
            <p className="text-sm text-[#4A5A4F] dark:text-[#9CB0A2]">
              {t.passport.emptyFilterMsg}
            </p>
            <button
              type="button"
              onClick={() => setPathwayFilter('all')}
              className="px-4 py-2 rounded-lg bg-[#1B4D3E] text-white text-xs font-semibold cursor-pointer"
            >
              {t.passport.showAllPathways}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {filteredPathways.map((pw) => {
              const estOutputKg = Math.round(activePassport.quantityKg * pw.expectedYieldRatio);
              const estGrossRev = Math.round(estOutputKg * pw.illustrativePricePerKgInr);
              const estOpCost =
                pw.illustrativeCollectionCostInr +
                pw.illustrativeProcessingCostInr +
                pw.illustrativePackagingCostInr;
              const estGrossMargin = estGrossRev - estOpCost;
              const isSelectedForCompare = selectedCompareIds.includes(pw.id);
              const complexityTranslated = t.passport.complexityMap[pw.complexity] || pw.complexity;

              return (
                <article
                  key={pw.id}
                  className="rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="h-40 bg-[#EFECE3] dark:bg-[#0D1611] overflow-hidden relative">
                      <img
                        src={pw.imageUrl || PATHWAY_COMPOST_IMAGE}
                        alt={pw.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-end justify-between p-4">
                        <span className="text-xs font-medium text-[#F4CB73]">{pw.category}</span>
                        <span className="text-xs font-mono font-semibold text-white tabular-nums">
                          {t.passport.fitScorePrefix} {pw.suitabilityScore}/100
                        </span>
                      </div>
                    </div>

                    <div className="p-5 space-y-4">
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#17231B] dark:text-[#ECF2EC]">
                          {pw.title}
                        </h3>
                        <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2] mt-1">
                          {t.passport.complexityLabel}: {complexityTranslated} · {t.passport.estSetupLabel}: ₹
                          <span className="tabular-nums">{pw.setupCostInr.toLocaleString('en-IN')}</span>
                        </p>
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-[#1B4D3E] dark:text-[#A3D9B1]">
                          {t.passport.whyScorePrefix} ({pw.suitabilityScore}/100)
                        </p>
                        <p className="text-xs text-[#4A5A4F] dark:text-[#B5C6BA] leading-relaxed">
                          {pw.suitabilityReason}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3 py-3 border-y border-[#17231B]/8 dark:border-white/8 text-xs">
                        <div>
                          <span className="text-[#6B7A70] dark:text-[#9CB0A2] block">
                            {t.passport.illustrativeOutputLabel}
                          </span>
                          <span className="font-semibold tabular-nums">
                            ~{estOutputKg.toLocaleString('en-IN')} {kgUnit}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#6B7A70] dark:text-[#9CB0A2] block">
                            {t.passport.assumedPriceLabel}
                          </span>
                          <span className="font-semibold tabular-nums">
                            ₹{pw.illustrativePricePerKgInr}/{kgUnit}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#6B7A70] dark:text-[#9CB0A2] block">
                            {t.passport.estRevenueLabel}
                          </span>
                          <span className="font-semibold tabular-nums">
                            ₹{estGrossRev.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#6B7A70] dark:text-[#9CB0A2] block">
                            {t.passport.estBatchMarginLabel}
                          </span>
                          <span
                            className={`font-semibold tabular-nums ${
                              estGrossMargin >= 0
                                ? 'text-[#1B4D3E] dark:text-[#A3D9B1]'
                                : 'text-[#B85335]'
                            }`}
                          >
                            ₹{estGrossMargin.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs text-[#4A5A4F] dark:text-[#B5C6BA]">
                        <p>
                          <strong className="text-[#17231B] dark:text-[#ECF2EC]">
                            {t.passport.equipmentRowLabel}{' '}
                          </strong>
                          {pw.requiredEquipment}
                        </p>
                        <p>
                          <strong className="text-[#17231B] dark:text-[#ECF2EC]">
                            {t.passport.infrastructureRowLabel}{' '}
                          </strong>
                          {pw.localFacilityNote}
                        </p>
                        <p className="flex items-start gap-1.5 text-[#8F351B] dark:text-[#F09A81]">
                          <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{pw.safetyAndEnvironment}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleCompare(pw.id)}
                      className={`px-3 py-2 min-h-[38px] rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                        isSelectedForCompare
                          ? 'bg-[#17231B] text-white border-[#17231B] dark:bg-white dark:text-[#0D1611]'
                          : 'border-[#17231B]/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      {isSelectedForCompare ? t.passport.selectedCompareBtn : t.passport.compareBtn}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSimulatePathway(pw, activePassport)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-lg bg-[#1B4D3E] hover:bg-[#153D31] dark:bg-[#2A6F59] text-white text-xs font-semibold cursor-pointer transition-colors"
                    >
                      <span>{t.cta.simulateProfit}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Side-by-Side Comparison Matrix */}
        {comparedPathways.length >= 2 && (
          <div className="rounded-2xl border border-[#17231B]/12 dark:border-white/12 bg-white dark:bg-[#142119] overflow-x-auto p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">{t.passport.compareTableTitle}</h3>
              <button
                type="button"
                onClick={() => setSelectedCompareIds([])}
                className="text-xs text-[#6B7A70] hover:underline cursor-pointer"
              >
                {t.passport.clearComparison}
              </button>
            </div>
            <table className="w-full text-left text-xs border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-[#17231B]/12 dark:border-white/12 text-[#6B7A70] dark:text-[#9CB0A2]">
                  <th className="py-2.5 pr-4 font-semibold">{t.passport.tableHeaders.factor}</th>
                  {comparedPathways.map((p) => (
                    <th key={p.id} className="py-2.5 px-4 font-bold text-[#17231B] dark:text-[#ECF2EC]">
                      {p.title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#17231B]/8 dark:divide-white/8">
                <tr>
                  <td className="py-2.5 pr-4 font-medium">{t.passport.tableHeaders.suitability}</td>
                  {comparedPathways.map((p) => (
                    <td key={p.id} className="py-2.5 px-4 tabular-nums font-semibold">
                      {p.suitabilityScore}/100 ({t.passport.complexityMap[p.complexity] || p.complexity})
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium">{t.passport.tableHeaders.setupCost}</td>
                  {comparedPathways.map((p) => (
                    <td key={p.id} className="py-2.5 px-4 tabular-nums">
                      ₹{p.setupCostInr.toLocaleString('en-IN')}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium">
                    {t.passport.tableHeaders.expectedOutputPrefix} ({activePassport.quantityKg} {kgUnit})
                  </td>
                  {comparedPathways.map((p) => (
                    <td key={p.id} className="py-2.5 px-4 tabular-nums">
                      ~{Math.round(activePassport.quantityKg * p.expectedYieldRatio).toLocaleString('en-IN')} {kgUnit}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium">{t.passport.tableHeaders.requiredEquipment}</td>
                  {comparedPathways.map((p) => (
                    <td key={p.id} className="py-2.5 px-4">
                      {p.requiredEquipment}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium">{t.passport.tableHeaders.safetyNote}</td>
                  {comparedPathways.map((p) => (
                    <td key={p.id} className="py-2.5 px-4">
                      {p.safetyAndEnvironment}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
