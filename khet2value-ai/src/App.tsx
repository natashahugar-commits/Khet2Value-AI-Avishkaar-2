/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  ChatTranscriptEntry,
  LanguageCode,
  MarketplaceEnquiry,
  MarketplaceListing,
  NavSection,
  ProfitInputs,
  ValuePathway,
  WastePassport,
} from './types';
import {
  getDemoMitraReply,
  getSampleRiceStrawPassport,
  getSampleRiceStrawPathways,
  SAMPLE_RICE_STRAW_PASSPORT,
  SAMPLE_RICE_STRAW_PATHWAYS,
} from './data/demoAndCatalog';
import { getDemoMarketplaceListings } from './data/marketplaceData';
import { TRANSLATIONS } from './i18n/translations';
import { TopNav } from './components/TopNav';
import { MitraDrawer } from './components/MitraDrawer';
import { OverviewPage } from './components/OverviewPage';
import { WastePassportWorkspace } from './components/WastePassportWorkspace';
import { ProfitLab } from './components/ProfitLab';
import { VillageExchange } from './components/VillageExchange';
import { FactsSection } from './components/FactsSection';
import { ImpactDashboard } from './components/ImpactDashboard';
import { BusinessModelPage } from './components/BusinessModelPage';

function readStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function buildDefaultProfitInputs(lang: LanguageCode): ProfitInputs {
  const samplePassport = getSampleRiceStrawPassport(lang);
  const samplePathway = getSampleRiceStrawPathways(lang)[0];
  return {
    pathwayId: samplePathway.id,
    pathwayTitle: samplePathway.title,
    materialName: samplePassport.materialName,
    wasteQuantityKg: samplePassport.quantityKg,
    collectionAndTransportInr: samplePathway.illustrativeCollectionCostInr,
    processingAndLabourInr: samplePathway.illustrativeProcessingCostInr,
    equipmentSetupInr: samplePathway.setupCostInr,
    expectedOutputKg: Math.round(samplePassport.quantityKg * samplePathway.expectedYieldRatio),
    sellingPricePerKgInr: samplePathway.illustrativePricePerKgInr,
    packagingAndOtherInr: samplePathway.illustrativePackagingCostInr,
  };
}

const DEFAULT_PROFIT_INPUTS: ProfitInputs = buildDefaultProfitInputs('en');

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [language, setLanguage] = useState<LanguageCode>(() => {
    const saved = readStoredJson<LanguageCode>('k2v_lang', 'en');
    return saved === 'kn' || saved === 'hi' || saved === 'en' ? saved : 'en';
  });
  const [isDark, setIsDark] = useState<boolean>(() => readStoredJson<boolean>('k2v_dark', false));
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);

  // Separate user-created records from sample demonstration records
  const [userPassports, setUserPassports] = useState<WastePassport[]>(() =>
    readStoredJson<WastePassport[]>('k2v_user_passports', [])
  );
  const [activePassport, setActivePassport] = useState<WastePassport>(() =>
    getSampleRiceStrawPassport(
      (() => {
        const saved = readStoredJson<LanguageCode>('k2v_lang', 'en');
        return saved === 'kn' || saved === 'hi' || saved === 'en' ? saved : 'en';
      })()
    )
  );

  const [profitInputs, setProfitInputs] = useState<ProfitInputs>(() => {
    const loaded = readStoredJson<ProfitInputs>('k2v_profit_inputs', DEFAULT_PROFIT_INPUTS);
    if (!loaded.pathwayId) {
      const matched = SAMPLE_RICE_STRAW_PATHWAYS.find(
        (p) => p.title === loaded.pathwayTitle
      );
      if (matched) {
        return { ...loaded, pathwayId: matched.id };
      }
    }
    return loaded;
  });

  const [userListings, setUserListings] = useState<MarketplaceListing[]>(() =>
    readStoredJson<MarketplaceListing[]>('k2v_user_listings', [])
  );
  const [enquiries, setEnquiries] = useState<MarketplaceEnquiry[]>(() =>
    readStoredJson<MarketplaceEnquiry[]>('k2v_enquiries', [])
  );
  const [discoveredMaterials, setDiscoveredMaterials] = useState<string[]>(() =>
    readStoredJson<string[]>('k2v_discoveries', [])
  );

  const [isMitraOpen, setIsMitraOpen] = useState(false);
  const [transcript, setTranscript] = useState<ChatTranscriptEntry[]>([]);
  const [pendingSpeakText, setPendingSpeakText] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('k2v_dark', JSON.stringify(isDark));
    } catch {
      // Ignore storage quota errors
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = language === 'kn' ? 'kn-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
    document.title = TRANSLATIONS[language].htmlTitle;
    try {
      localStorage.setItem('k2v_lang', JSON.stringify(language));
    } catch {
      // Ignore storage quota errors
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem('k2v_user_passports', JSON.stringify(userPassports));
    } catch {
      // Ignore
    }
  }, [userPassports]);

  useEffect(() => {
    try {
      localStorage.setItem('k2v_profit_inputs', JSON.stringify(profitInputs));
    } catch {
      // Ignore
    }
  }, [profitInputs]);

  useEffect(() => {
    try {
      localStorage.setItem('k2v_user_listings', JSON.stringify(userListings));
    } catch {
      // Ignore
    }
  }, [userListings]);

  useEffect(() => {
    try {
      localStorage.setItem('k2v_enquiries', JSON.stringify(enquiries));
    } catch {
      // Ignore
    }
  }, [enquiries]);

  useEffect(() => {
    try {
      localStorage.setItem('k2v_discoveries', JSON.stringify(discoveredMaterials));
    } catch {
      // Ignore
    }
  }, [discoveredMaterials]);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setAiConfigured(Boolean(data.aiConfigured)))
      .catch(() => setAiConfigured(false));
  }, []);

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveNewPassport = (passport: WastePassport) => {
    setUserPassports((prev) => [passport, ...prev]);
    setActivePassport(passport);
  };

  const handleSimulatePathway = (pathway: ValuePathway, passport: WastePassport) => {
    setProfitInputs({
      pathwayId: pathway.id,
      pathwayTitle: pathway.title,
      materialName: passport.materialName,
      wasteQuantityKg: passport.quantityKg,
      collectionAndTransportInr: pathway.illustrativeCollectionCostInr,
      processingAndLabourInr: pathway.illustrativeProcessingCostInr,
      equipmentSetupInr: pathway.setupCostInr,
      expectedOutputKg: Math.max(1, Math.round(passport.quantityKg * pathway.expectedYieldRatio)),
      sellingPricePerKgInr: pathway.illustrativePricePerKgInr,
      packagingAndOtherInr: pathway.illustrativePackagingCostInr,
    });
    handleNavigate('profit-lab');
  };

  const handleReadAloudExternal = (text: string) => {
    setPendingSpeakText(text);
    setIsMitraOpen(true);
  };

  const handleRunHackathonDemo = async () => {
    const knSamplePassport = getSampleRiceStrawPassport('kn');
    setLanguage('kn');
    setActivePassport(knSamplePassport);
    setProfitInputs(buildDefaultProfitInputs('kn'));
    setActiveSection('passport');
    setIsMitraOpen(true);

    const sampleQuestionKn = 'ನನ್ನ ಹತ್ತಿರ 500 ಕೆಜಿ ಒಣ ಭತ್ತದ ಹುಲ್ಲು ಇದೆ. ಇದರಿಂದ ನಾನು ಏನು ಮಾಡಬಹುದು?';
    const userMsg: ChatTranscriptEntry = {
      id: `demo-u-${Date.now()}`,
      role: 'user',
      text: sampleQuestionKn,
      language: 'kn',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const replyText = getDemoMitraReply(sampleQuestionKn, 'kn');
    const assistantMsg: ChatTranscriptEntry = {
      id: `demo-a-${Date.now() + 1}`,
      role: 'assistant',
      text: replyText,
      language: 'kn',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      modeTag: aiConfigured ? 'Live Gemini' : 'Offline Demo Guidance',
    };

    setTranscript((prev) => [...prev, userMsg, assistantMsg]);

    if (aiConfigured) {
      try {
        const res = await fetch('/api/mitra/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: sampleQuestionKn,
            language: 'kn',
            context: `Active batch: 500 kg ${knSamplePassport.materialName} (${knSamplePassport.location}).`,
          }),
        });
        const data = await res.json();
        if (res.ok && data.reply) {
          setTranscript((prev) =>
            prev.map((m) =>
              m.id === assistantMsg.id
                ? { ...m, text: data.reply, modeTag: 'Live Gemini' }
                : m
            )
          );
        }
      } catch {
        // Keep transparent offline Kannada fallback already placed
      }
    }
  };

  const t = TRANSLATIONS[language];
  const localizedSamplePassport = getSampleRiceStrawPassport(language);
  const displayedActivePassport =
    activePassport.isSample || activePassport.id === SAMPLE_RICE_STRAW_PASSPORT.id
      ? localizedSamplePassport
      : activePassport;
  const demoListings = getDemoMarketplaceListings(language);

  const activeContextSummary = `Active section: ${activeSection}. Active batch: ${displayedActivePassport.quantityKg} kg ${displayedActivePassport.materialName} (${displayedActivePassport.moistureCondition}) at ${displayedActivePassport.location}. Profit Lab modeling ${profitInputs.pathwayTitle} on ${profitInputs.wasteQuantityKg} kg. User selected UI language: ${language}.`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F1] text-[#17231B] dark:bg-[#0D1611] dark:text-[#ECF2EC] transition-colors">
      <TopNav
        activeSection={activeSection}
        onNavigate={handleNavigate}
        language={language}
        onLanguageChange={setLanguage}
        isDark={isDark}
        onToggleDark={() => setIsDark((prev) => !prev)}
        onOpenMitra={() => setIsMitraOpen(true)}
        onRunHackathonDemo={handleRunHackathonDemo}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {activeSection === 'overview' && (
          <OverviewPage
            language={language}
            onNavigate={handleNavigate}
            onOpenMitra={() => setIsMitraOpen(true)}
            onRunHackathonDemo={handleRunHackathonDemo}
            userPassports={userPassports}
            userListingsCount={userListings.length}
            activePassport={displayedActivePassport}
          />
        )}

        {activeSection === 'passport' && (
          <WastePassportWorkspace
            language={language}
            activePassport={displayedActivePassport}
            samplePassport={localizedSamplePassport}
            userPassports={userPassports}
            onSelectPassport={setActivePassport}
            onSaveNewPassport={handleSaveNewPassport}
            onSimulatePathway={handleSimulatePathway}
            aiConfigured={aiConfigured}
          />
        )}

        {activeSection === 'profit-lab' && (
          <ProfitLab
            language={language}
            inputs={profitInputs}
            onChangeInputs={setProfitInputs}
            onResetToSample={() => setProfitInputs(buildDefaultProfitInputs(language))}
          />
        )}

        {activeSection === 'exchange' && (
          <VillageExchange
            language={language}
            demoListings={demoListings}
            userListings={userListings}
            enquiries={enquiries}
            onCreateListing={(listing) => setUserListings((prev) => [listing, ...prev])}
            onSendEnquiry={(enq) => setEnquiries((prev) => [enq, ...prev])}
          />
        )}

        {activeSection === 'facts' && (
          <FactsSection
            language={language}
            onReadAloud={handleReadAloudExternal}
            discoveredMaterials={discoveredMaterials}
            onLogDiscovery={(mat) => setDiscoveredMaterials((prev) => [mat, ...prev])}
          />
        )}

        {activeSection === 'impact' && (
          <ImpactDashboard
            language={language}
            samplePassport={localizedSamplePassport}
            userPassports={userPassports}
            userListings={userListings}
            profitInputs={profitInputs}
            discoveredCount={discoveredMaterials.length}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'business-model' && <BusinessModelPage language={language} />}
      </main>

      {/* Quiet Footer */}
      <footer className="no-print border-t border-[#17231B]/10 dark:border-white/10 bg-[#F2EFE7] dark:bg-[#0A110D] py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#4A5A4F] dark:text-[#9CB0A2]">
          <div>
            <p className="font-display font-bold text-sm text-[#17231B] dark:text-[#ECF2EC]">
              {t.brandName} — {t.tagline}
            </p>
            <p className="mt-1">
              {t.footer.subtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('passport')}
              className="hover:underline cursor-pointer"
            >
              {t.nav.passport}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('profit-lab')}
              className="hover:underline cursor-pointer"
            >
              {t.nav.profitLab}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('facts')}
              className="hover:underline cursor-pointer"
            >
              {t.nav.facts}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('business-model')}
              className="hover:underline cursor-pointer"
            >
              {t.nav.businessModel}
            </button>
          </div>
        </div>
      </footer>

      <MitraDrawer
        isOpen={isMitraOpen}
        onClose={() => setIsMitraOpen(false)}
        language={language}
        onLanguageChange={setLanguage}
        aiConfigured={aiConfigured}
        activeContextSummary={activeContextSummary}
        transcript={transcript}
        onAddMessage={(entry) => setTranscript((prev) => [...prev, entry])}
        pendingSpeakText={pendingSpeakText}
        onClearPendingSpeak={() => setPendingSpeakText(null)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
