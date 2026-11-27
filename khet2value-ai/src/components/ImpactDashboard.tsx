import React from 'react';
import { Info, ArrowRight } from 'lucide-react';
import { LanguageCode, MarketplaceListing, NavSection, ProfitInputs, WastePassport } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { getSampleRiceStrawPathways } from '../data/demoAndCatalog';

interface ImpactDashboardProps {
  language: LanguageCode;
  samplePassport: WastePassport;
  userPassports: WastePassport[];
  userListings: MarketplaceListing[];
  profitInputs: ProfitInputs;
  discoveredCount: number;
  onNavigate: (section: NavSection) => void;
}

export const ImpactDashboard: React.FC<ImpactDashboardProps> = ({
  language,
  samplePassport,
  userPassports,
  userListings,
  profitInputs,
  discoveredCount,
  onNavigate,
}) => {
  const t = TRANSLATIONS[language];
  const kgUnit = language === 'kn' ? 'ಕೆಜಿ' : language === 'hi' ? 'किग्रा' : 'kg';
  const unspecifiedLabel =
    language === 'kn' ? 'ನಿರ್ದಿಷ್ಟಪಡಿಸಿಲ್ಲ' : language === 'hi' ? 'अनिर्दिष्ट' : 'Unspecified';

  // Localize sample pathway title if Profit Lab is tracking a sample pathway
  const samplePathways = getSampleRiceStrawPathways(language);
  const matchedSamplePathway = profitInputs.pathwayId
    ? samplePathways.find((pw) => pw.id === profitInputs.pathwayId)
    : undefined;
  const activePathwayTitle = matchedSamplePathway?.title ?? profitInputs.pathwayTitle;

  // 1. Actual User-Recorded Data (strictly isolated from simulations)
  const recordedBatchCount = userPassports.length;
  const recordedKg = userPassports.reduce((sum, p) => sum + p.quantityKg, 0);
  const recordedPathwaysIdentified = userPassports.reduce((sum, p) => sum + p.pathways.length, 0);

  // District participation from user-recorded batches
  const districtTotals = userPassports.reduce<Record<string, number>>((acc, p) => {
    const key = p.district || p.location || unspecifiedLabel;
    acc[key] = (acc[key] || 0) + p.quantityKg;
    return acc;
  }, {});

  // 2. Illustrative Forecast / Simulation Data (Sample Demo + Active Profit Lab Simulation)
  const simulatedGrossRev = profitInputs.expectedOutputKg * profitInputs.sellingPricePerKgInr;
  const simulatedTotalCost =
    profitInputs.collectionAndTransportInr +
    profitInputs.processingAndLabourInr +
    profitInputs.packagingAndOtherInr +
    profitInputs.equipmentSetupInr;
  const simulatedNetProfit = simulatedGrossRev - simulatedTotalCost;

  const combinedScopeKg = recordedKg + samplePassport.quantityKg;

  return (
    <div className="space-y-8 pb-16">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17231B] dark:text-[#ECF2EC]">
          {t.impact.pageTitle}
        </h1>
        <p className="text-sm text-[#4A5A4F] dark:text-[#9CB0A2] mt-1">
          {t.impact.pageSubtitle}
        </p>
      </div>

      {/* Integrity Banner */}
      <div className="p-4 rounded-xl bg-[#D49A2A]/12 border border-[#D49A2A]/30 flex items-start gap-3">
        <Info className="w-4 h-4 text-[#8A5A08] dark:text-[#F4CB73] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs text-[#6D4705] dark:text-[#F4CB73] leading-relaxed">
          <strong className="font-semibold">{t.impact.standardHeading} </strong>
          {t.impact.standardBody}
        </p>
      </div>

      {/* SECTION 1: ACTUAL USER-RECORDED DATA */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-[#17231B] dark:text-[#ECF2EC]">
            {t.impact.sec1Title}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('passport')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4D3E] dark:text-[#A3D9B1] hover:underline cursor-pointer shrink-0"
          >
            <span>{t.impact.logNewBatchLink}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-5">
            <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">{t.impact.kpiBatches}</p>
            <p className="font-display text-3xl font-bold tabular-nums mt-1">{recordedBatchCount}</p>
            <p className="text-xs text-[#4A5A4F] dark:text-[#9CB0A2] mt-1">{t.impact.kpiBatchesSub}</p>
          </div>
          <div className="rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-5">
            <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">{t.impact.kpiMaterial}</p>
            <p className="font-display text-3xl font-bold tabular-nums mt-1">
              {recordedKg.toLocaleString('en-IN')} <span className="text-base font-normal">{kgUnit}</span>
            </p>
            <p className="text-xs text-[#4A5A4F] dark:text-[#9CB0A2] mt-1">{t.impact.kpiMaterialSub}</p>
          </div>
          <div className="rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-5">
            <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">{t.impact.kpiPathways}</p>
            <p className="font-display text-3xl font-bold tabular-nums mt-1">{recordedPathwaysIdentified}</p>
            <p className="text-xs text-[#4A5A4F] dark:text-[#9CB0A2] mt-1">{t.impact.kpiPathwaysSub}</p>
          </div>
          <div className="rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-5">
            <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">{t.impact.kpiExchange}</p>
            <p className="font-display text-3xl font-bold tabular-nums mt-1">
              {userListings.length + discoveredCount}
            </p>
            <p className="text-xs text-[#4A5A4F] dark:text-[#9CB0A2] mt-1">
              {userListings.length} {t.impact.kpiListingsWord} · {discoveredCount} {t.impact.kpiFindsWord}
            </p>
          </div>
        </div>

        {/* District Breakdown for User Batches */}
        <div className="rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-6">
          <h3 className="font-display text-base font-bold mb-3">
            {t.impact.districtTitle}
          </h3>
          {Object.keys(districtTotals).length === 0 ? (
            <p className="text-sm text-[#6B7A70] dark:text-[#9CB0A2]">
              {t.impact.districtEmpty}
            </p>
          ) : (
            <div className="space-y-3">
              {Object.entries(districtTotals).map(([dist, kg]) => (
                <div key={dist} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold">{dist}</span>
                    <span className="font-mono tabular-nums">
                      {kg.toLocaleString('en-IN')} {kgUnit}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded bg-[#EFECE3] dark:bg-[#0D1611] overflow-hidden">
                    <div
                      className="h-full bg-[#1B4D3E] dark:bg-[#3A9374] rounded"
                      style={{ width: `${Math.min(100, (kg / Math.max(1, recordedKg)) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 2: SIMULATIONS & ILLUSTRATIVE POTENTIAL */}
      <section className="space-y-4 pt-4 border-t border-[#17231B]/10 dark:border-white/10">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-[#17231B] dark:text-[#ECF2EC]">
            {t.impact.sec2Title}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('profit-lab')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B4D3E] dark:text-[#A3D9B1] hover:underline cursor-pointer shrink-0"
          >
            <span>{t.impact.editProfitLink}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-5 space-y-2">
            <p className="text-xs font-semibold text-[#8A5A08] dark:text-[#F4CB73]">
              {t.impact.diversionTitle}
            </p>
            <p className="font-display text-2xl font-bold tabular-nums">
              {combinedScopeKg.toLocaleString('en-IN')} {kgUnit}
            </p>
            <p className="text-xs text-[#4A5A4F] dark:text-[#9CB0A2] leading-relaxed">
              {t.impact.diversionDescPrefix} {samplePassport.quantityKg} {t.impact.diversionDescMid}{' '}
              {recordedKg} {t.impact.diversionDescSuffix}
            </p>
          </div>

          <div className="rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-5 space-y-2">
            <p className="text-xs font-semibold text-[#8A5A08] dark:text-[#F4CB73]">
              {t.impact.forecastTitlePrefix} ({activePathwayTitle})
            </p>
            <p className="font-display text-2xl font-bold tabular-nums">
              ₹{Math.round(simulatedGrossRev).toLocaleString('en-IN')} {t.impact.forecastGrossSuffix}
            </p>
            <p className="text-xs text-[#4A5A4F] dark:text-[#9CB0A2] leading-relaxed tabular-nums">
              {t.impact.forecastSubPrefix} ₹{Math.round(simulatedNetProfit).toLocaleString('en-IN')}{' '}
              {t.impact.forecastSubMid} {profitInputs.wasteQuantityKg} {t.impact.forecastSubSuffix}
            </p>
          </div>

          <div className="rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-5 space-y-2">
            <p className="text-xs font-semibold text-[#8A5A08] dark:text-[#F4CB73]">
              {t.impact.spectrumTitle}
            </p>
            <div className="space-y-2 pt-1 text-xs">
              {samplePassport.pathways.map((pw) => {
                const estRev = Math.round(
                  samplePassport.quantityKg * pw.expectedYieldRatio * pw.illustrativePricePerKgInr
                );
                return (
                  <div key={pw.id} className="flex justify-between">
                    <span className="truncate pr-2">{pw.title}</span>
                    <span className="font-mono tabular-nums font-semibold shrink-0">
                      ~₹{estRev.toLocaleString('en-IN')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
