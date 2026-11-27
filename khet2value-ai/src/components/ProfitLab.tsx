import React from 'react';
import { Printer, RotateCcw, Info } from 'lucide-react';
import { LanguageCode, ProfitInputs, ProfitScenario } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { getSampleRiceStrawPassport, getSampleRiceStrawPathways } from '../data/demoAndCatalog';

interface ProfitLabProps {
  language: LanguageCode;
  inputs: ProfitInputs;
  onChangeInputs: (updated: ProfitInputs) => void;
  onResetToSample: () => void;
}

export const ProfitLab: React.FC<ProfitLabProps> = ({
  language,
  inputs,
  onChangeInputs,
  onResetToSample,
}) => {
  const t = TRANSLATIONS[language];
  const kgUnit = language === 'kn' ? 'ಕೆಜಿ' : language === 'hi' ? 'किग्रा' : 'kg';
  const samplePathways = getSampleRiceStrawPathways(language);
  const samplePassport = getSampleRiceStrawPassport(language);

  const matchedSamplePathway = inputs.pathwayId
    ? samplePathways.find((p) => p.id === inputs.pathwayId)
    : undefined;
  const displayPathwayTitle = matchedSamplePathway?.title ?? inputs.pathwayTitle;
  const displayMaterialName = matchedSamplePathway ? samplePassport.materialName : inputs.materialName;

  const updateField = (field: keyof ProfitInputs, value: number | string) => {
    onChangeInputs({
      ...inputs,
      [field]: value,
    });
  };

  const totalOperatingCost =
    inputs.collectionAndTransportInr +
    inputs.processingAndLabourInr +
    inputs.packagingAndOtherInr;
  const totalCostWithSetup = totalOperatingCost + inputs.equipmentSetupInr;

  const grossRevenue = inputs.expectedOutputKg * inputs.sellingPricePerKgInr;
  const netProfit = grossRevenue - totalCostWithSetup;
  const profitMarginPercent = grossRevenue > 0 ? (netProfit / grossRevenue) * 100 : null;

  const breakEvenPricePerKg =
    inputs.expectedOutputKg > 0 ? totalCostWithSetup / inputs.expectedOutputKg : null;
  const breakEvenOutputKg =
    inputs.sellingPricePerKgInr > 0 ? totalCostWithSetup / inputs.sellingPricePerKgInr : null;

  const costPerInputKg =
    inputs.wasteQuantityKg > 0 ? totalCostWithSetup / inputs.wasteQuantityKg : 0;
  const revenuePerInputKg =
    inputs.wasteQuantityKg > 0 ? grossRevenue / inputs.wasteQuantityKg : 0;

  const scenarios: ProfitScenario[] = [
    {
      label: t.profitLab.scenarios.conservative.label,
      assumptionNote: t.profitLab.scenarios.conservative.note,
      grossRevenue: grossRevenue * 0.8,
      totalCost: totalOperatingCost * 1.1 + inputs.equipmentSetupInr,
      netProfit: grossRevenue * 0.8 - (totalOperatingCost * 1.1 + inputs.equipmentSetupInr),
      marginPercent:
        grossRevenue * 0.8 > 0
          ? ((grossRevenue * 0.8 - (totalOperatingCost * 1.1 + inputs.equipmentSetupInr)) /
              (grossRevenue * 0.8)) *
            100
          : null,
    },
    {
      label: t.profitLab.scenarios.moderate.label,
      assumptionNote: t.profitLab.scenarios.moderate.note,
      grossRevenue,
      totalCost: totalCostWithSetup,
      netProfit,
      marginPercent: profitMarginPercent,
    },
    {
      label: t.profitLab.scenarios.optimistic.label,
      assumptionNote: t.profitLab.scenarios.optimistic.note,
      grossRevenue: grossRevenue * 1.15,
      totalCost: totalCostWithSetup,
      netProfit: grossRevenue * 1.15 - totalCostWithSetup,
      marginPercent:
        grossRevenue * 1.15 > 0
          ? ((grossRevenue * 1.15 - totalCostWithSetup) / (grossRevenue * 1.15)) * 100
          : null,
    },
  ];

  const maxChartValue = Math.max(
    1,
    ...scenarios.flatMap((s) => [s.grossRevenue, s.totalCost, Math.abs(s.netProfit)])
  );

  const loadPreset = (idx: number) => {
    const pw = samplePathways[idx];
    if (!pw) return;
    onChangeInputs({
      pathwayId: pw.id,
      pathwayTitle: pw.title,
      materialName: samplePassport.materialName,
      wasteQuantityKg: 500,
      collectionAndTransportInr: pw.illustrativeCollectionCostInr,
      processingAndLabourInr: pw.illustrativeProcessingCostInr,
      equipmentSetupInr: pw.setupCostInr,
      expectedOutputKg: Math.round(500 * pw.expectedYieldRatio),
      sellingPricePerKgInr: pw.illustrativePricePerKgInr,
      packagingAndOtherInr: pw.illustrativePackagingCostInr,
    });
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header & Quick Presets */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17231B] dark:text-[#ECF2EC]">
            {t.profitLab.pageTitle}
          </h1>
          <p className="text-sm text-[#4A5A4F] dark:text-[#9CB0A2] mt-1">
            {t.profitLab.pageSubtitlePrefix}{' '}
            <strong className="text-[#17231B] dark:text-white">{displayPathwayTitle}</strong>.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          {samplePathways.map((pw, idx) => {
            const isSelected =
              inputs.pathwayId === pw.id || displayPathwayTitle === pw.title;
            return (
              <button
                key={pw.id}
                type="button"
                onClick={() => loadPreset(idx)}
                className={`px-3 py-2 min-h-[38px] rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-[#1B4D3E] text-white border-[#1B4D3E] dark:bg-[#2A6F59]'
                    : 'bg-white dark:bg-[#142119] border-[#17231B]/12 dark:border-white/12 hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                {t.profitLab.presetPrefix}: {pw.title.split(' ').slice(0, 2).join(' ')}
              </button>
            );
          })}
          <button
            type="button"
            onClick={onResetToSample}
            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg border border-[#17231B]/15 dark:border-white/15 text-xs font-medium hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.cta.reset}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-lg bg-[#D49A2A] hover:bg-[#BE8720] text-[#17231B] text-xs font-bold cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.cta.printReport}</span>
          </button>
        </div>
      </div>

      {/* Assumption Transparency Notice */}
      <div className="p-4 rounded-xl bg-[#D49A2A]/12 border border-[#D49A2A]/30 flex items-start gap-3">
        <Info className="w-4 h-4 text-[#8A5A08] dark:text-[#F4CB73] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs text-[#6D4705] dark:text-[#F4CB73] leading-relaxed">
          <strong className="font-semibold">{t.profitLab.assumptionHeading} </strong>
          {t.disclaimers.illustrativeFinancialsNote} {t.profitLab.assumptionBody}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Editable Simulator Inputs */}
        <div className="lg:col-span-5 rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-6 space-y-4">
          <h2 className="font-display text-lg font-bold">{t.profitLab.formTitle}</h2>

          <div className="space-y-1.5">
            <label htmlFor="pl-waste" className="flex justify-between text-xs font-medium">
              <span>{t.profitLab.fields.wasteQty}</span>
              <span className="font-mono text-[#6B7A70] dark:text-[#9CB0A2]">{t.profitLab.inputTag}</span>
            </label>
            <input
              id="pl-waste"
              type="number"
              min={1}
              value={inputs.wasteQuantityKg}
              onChange={(e) => updateField('wasteQuantityKg', Math.max(1, Number(e.target.value) || 0))}
              className="w-full px-3.5 py-2.5 min-h-[42px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm tabular-nums"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="pl-collect" className="block text-xs font-medium">
                {t.profitLab.fields.collectionCost}
              </label>
              <input
                id="pl-collect"
                type="number"
                min={0}
                value={inputs.collectionAndTransportInr}
                onChange={(e) =>
                  updateField('collectionAndTransportInr', Math.max(0, Number(e.target.value) || 0))
                }
                className="w-full px-3.5 py-2.5 min-h-[42px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pl-process" className="block text-xs font-medium">
                {t.profitLab.fields.processingCost}
              </label>
              <input
                id="pl-process"
                type="number"
                min={0}
                value={inputs.processingAndLabourInr}
                onChange={(e) =>
                  updateField('processingAndLabourInr', Math.max(0, Number(e.target.value) || 0))
                }
                className="w-full px-3.5 py-2.5 min-h-[42px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="pl-setup" className="block text-xs font-medium">
                {t.profitLab.fields.equipmentCost}
              </label>
              <input
                id="pl-setup"
                type="number"
                min={0}
                value={inputs.equipmentSetupInr}
                onChange={(e) =>
                  updateField('equipmentSetupInr', Math.max(0, Number(e.target.value) || 0))
                }
                className="w-full px-3.5 py-2.5 min-h-[42px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pl-pack" className="block text-xs font-medium">
                {t.profitLab.fields.packagingCost}
              </label>
              <input
                id="pl-pack"
                type="number"
                min={0}
                value={inputs.packagingAndOtherInr}
                onChange={(e) =>
                  updateField('packagingAndOtherInr', Math.max(0, Number(e.target.value) || 0))
                }
                className="w-full px-3.5 py-2.5 min-h-[42px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm tabular-nums"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-[#17231B]/8 dark:border-white/8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="pl-output" className="block text-xs font-medium">
                {t.profitLab.fields.expectedOutput}
              </label>
              <input
                id="pl-output"
                type="number"
                min={0}
                value={inputs.expectedOutputKg}
                onChange={(e) =>
                  updateField('expectedOutputKg', Math.max(0, Number(e.target.value) || 0))
                }
                className="w-full px-3.5 py-2.5 min-h-[42px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm tabular-nums"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="pl-price" className="block text-xs font-medium">
                {t.profitLab.fields.sellingPrice}
              </label>
              <input
                id="pl-price"
                type="number"
                min={0}
                step="0.5"
                value={inputs.sellingPricePerKgInr}
                onChange={(e) =>
                  updateField('sellingPricePerKgInr', Math.max(0, Number(e.target.value) || 0))
                }
                className="w-full px-3.5 py-2.5 min-h-[42px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-sm tabular-nums"
              />
            </div>
          </div>
        </div>

        {/* Right: Explore Your Business Potential Report */}
        <div className="lg:col-span-7 rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-6 space-y-6 print-only-clean">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#17231B]/10 dark:border-white/10">
            <div>
              <p className="text-xs font-semibold text-[#1B4D3E] dark:text-[#A3D9B1]">
                {t.profitLab.reportKicker}
              </p>
              <h2 className="font-display text-xl font-bold mt-0.5">
                {displayPathwayTitle} ({displayMaterialName})
              </h2>
            </div>
            <span className="text-xs text-[#6B7A70] dark:text-[#9CB0A2] tabular-nums">
              {t.profitLab.reportInputPrefix}: {inputs.wasteQuantityKg.toLocaleString('en-IN')} {kgUnit}
            </span>
          </div>

          {/* Key Calculated Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-3.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0F1A14]">
              <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">{t.profitLab.metrics.totalCost}</p>
              <p className="font-display text-xl font-bold tabular-nums mt-1">
                ₹{Math.round(totalCostWithSetup).toLocaleString('en-IN')}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0F1A14]">
              <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">{t.profitLab.metrics.grossRevenue}</p>
              <p className="font-display text-xl font-bold tabular-nums mt-1">
                ₹{Math.round(grossRevenue).toLocaleString('en-IN')}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0F1A14]">
              <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">{t.profitLab.metrics.estProfit}</p>
              <p
                className={`font-display text-xl font-bold tabular-nums mt-1 ${
                  netProfit >= 0 ? 'text-[#1B4D3E] dark:text-[#A3D9B1]' : 'text-[#B85335]'
                }`}
              >
                ₹{Math.round(netProfit).toLocaleString('en-IN')}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F6F1] dark:bg-[#0F1A14]">
              <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">{t.profitLab.metrics.profitMargin}</p>
              <p className="font-display text-xl font-bold tabular-nums mt-1">
                {profitMarginPercent !== null ? `${profitMarginPercent.toFixed(1)}%` : t.profitLab.metrics.na}
              </p>
            </div>
          </div>

          {/* Formula Breakdown & Per-Kg Unit Economics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-[#17231B] dark:text-[#ECF2EC]">
                {t.profitLab.formulasHeading}
              </h3>
              <div className="space-y-1.5 text-[#4A5A4F] dark:text-[#B5C6BA]">
                <div className="flex justify-between gap-2">
                  <span>{t.profitLab.operatingCostsRow}</span>
                  <span className="font-mono tabular-nums shrink-0">₹{totalOperatingCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>{t.profitLab.setupCostRow}</span>
                  <span className="font-mono tabular-nums shrink-0">₹{inputs.equipmentSetupInr.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between gap-2 font-semibold text-[#17231B] dark:text-[#ECF2EC] pt-1 border-t border-[#17231B]/10 dark:border-white/10">
                  <span>{t.profitLab.totalCostRow}</span>
                  <span className="font-mono tabular-nums shrink-0">₹{totalCostWithSetup.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between gap-2 pt-1">
                  <span>{t.profitLab.breakEvenPriceRow}</span>
                  <span className="font-mono tabular-nums font-semibold shrink-0">
                    {breakEvenPricePerKg !== null
                      ? `₹${breakEvenPricePerKg.toFixed(2)}/${kgUnit}`
                      : t.profitLab.enterOutputHint}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>{t.profitLab.breakEvenOutputRow}</span>
                  <span className="font-mono tabular-nums font-semibold shrink-0">
                    {breakEvenOutputKg !== null
                      ? `${Math.ceil(breakEvenOutputKg).toLocaleString('en-IN')} ${kgUnit}`
                      : t.profitLab.enterPriceHint}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-bold text-[#17231B] dark:text-[#ECF2EC]">
                {t.profitLab.unitEconHeading}
              </h3>
              <div className="space-y-1.5 text-[#4A5A4F] dark:text-[#B5C6BA]">
                <div className="flex justify-between gap-2">
                  <span>{t.profitLab.costPerRawKgRow}</span>
                  <span className="font-mono tabular-nums shrink-0">₹{costPerInputKg.toFixed(2)}/{kgUnit}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>{t.profitLab.revPerRawKgRow}</span>
                  <span className="font-mono tabular-nums shrink-0">₹{revenuePerInputKg.toFixed(2)}/{kgUnit}</span>
                </div>
                <div className="flex justify-between gap-2 font-semibold text-[#17231B] dark:text-[#ECF2EC] pt-1 border-t border-[#17231B]/10 dark:border-white/10">
                  <span>{t.profitLab.netValuePerRawKgRow}</span>
                  <span className="font-mono tabular-nums shrink-0">
                    ₹{(revenuePerInputKg - costPerInputKg).toFixed(2)}/{kgUnit}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Scenario Comparison Chart & Table */}
          <div className="space-y-4 pt-4 border-t border-[#17231B]/10 dark:border-white/10">
            <h3 className="text-sm font-bold text-[#17231B] dark:text-[#ECF2EC]">
              {t.profitLab.scenariosHeading}
            </h3>

            <div className="space-y-3">
              {scenarios.map((sc) => {
                const revWidth = Math.max(2, (sc.grossRevenue / maxChartValue) * 100);
                const costWidth = Math.max(2, (sc.totalCost / maxChartValue) * 100);
                return (
                  <div key={sc.label} className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between text-xs gap-2">
                      <span className="font-semibold">
                        {sc.label}{' '}
                        <span className="font-normal text-[#6B7A70] dark:text-[#9CB0A2]">
                          ({sc.assumptionNote})
                        </span>
                      </span>
                      <span
                        className={`font-mono font-semibold tabular-nums ${
                          sc.netProfit >= 0 ? 'text-[#1B4D3E] dark:text-[#A3D9B1]' : 'text-[#B85335]'
                        }`}
                      >
                        {t.profitLab.profitPrefix}: ₹{Math.round(sc.netProfit).toLocaleString('en-IN')}
                        {sc.marginPercent !== null ? ` (${sc.marginPercent.toFixed(1)}%)` : ''}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="h-2.5 w-full rounded bg-[#EFECE3] dark:bg-[#0D1611] overflow-hidden">
                        <div
                          className="h-full bg-[#1B4D3E] dark:bg-[#3A9374] rounded"
                          style={{ width: `${Math.min(100, revWidth)}%` }}
                          title={`${t.profitLab.legendRevenue}: ₹${Math.round(sc.grossRevenue)}`}
                        />
                      </div>
                      <div className="h-2 w-full rounded bg-[#EFECE3] dark:bg-[#0D1611] overflow-hidden">
                        <div
                          className="h-full bg-[#D49A2A] rounded"
                          style={{ width: `${Math.min(100, costWidth)}%` }}
                          title={`${t.profitLab.legendTotalCost}: ₹${Math.round(sc.totalCost)}`}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
              <div className="flex items-center gap-4 text-xs text-[#6B7A70] dark:text-[#9CB0A2] pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-2 rounded-xs bg-[#1B4D3E] dark:bg-[#3A9374]" /> {t.profitLab.legendRevenue}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-2 rounded-xs bg-[#D49A2A]" /> {t.profitLab.legendTotalCost}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
