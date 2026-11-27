import React, { useState } from 'react';
import { Info, Check } from 'lucide-react';
import { LanguageCode } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface BusinessModelPageProps {
  language: LanguageCode;
}

export const BusinessModelPage: React.FC<BusinessModelPageProps> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const bm = t.businessModel;

  // Editable Pricing Experiment Assumptions (clearly labeled as unvalidated hypotheses)
  const [entrepreneurPrice, setEntrepreneurPrice] = useState(199);
  const [entrepreneurSubscribers, setEntrepreneurSubscribers] = useState(120);
  const [b2bPrice, setB2bPrice] = useState(2499);
  const [b2bClients, setB2bClients] = useState(18);
  const [institutionPrice, setInstitutionPrice] = useState(15000);
  const [institutionClients, setInstitutionClients] = useState(4);
  const [reportPrice, setReportPrice] = useState(299);
  const [monthlyReports, setMonthlyReports] = useState(45);
  const [leadFeePercent, setLeadFeePercent] = useState(2.5);
  const [facilitatedGmv, setFacilitatedGmv] = useState(300000);
  const [trainingPackagePrice, setTrainingPackagePrice] = useState(12000);
  const [trainingWorkshopsPerMonth] = useState(3);
  const [cacInr, setCacInr] = useState(450);

  const mrrEntrepreneur = entrepreneurPrice * entrepreneurSubscribers;
  const mrrB2b = b2bPrice * b2bClients;
  const mrrInstitution = institutionPrice * institutionClients;
  const mrrReports = reportPrice * monthlyReports;
  const mrrExchange = (facilitatedGmv * leadFeePercent) / 100;
  const mrrTraining = trainingPackagePrice * trainingWorkshopsPerMonth;

  const totalIllustrativeMrr =
    mrrEntrepreneur + mrrB2b + mrrInstitution + mrrReports + mrrExchange + mrrTraining;

  const blendedArpu =
    entrepreneurSubscribers + b2bClients + institutionClients > 0
      ? totalIllustrativeMrr / (entrepreneurSubscribers + b2bClients + institutionClients)
      : 0;
  const assumed12MoLtv = blendedArpu * 8; // Conservative 8-month retention assumption
  const ltvCacRatio = cacInr > 0 ? assumed12MoLtv / cacInr : 0;

  const resolveStreamPrice = (template: string) => {
    switch (template) {
      case 'free':
        return bm.freePriceLabel;
      case 'ent':
        return `₹${entrepreneurPrice}${bm.perMonthSuffix}`;
      case 'rep':
        return `₹${reportPrice}${bm.perReportSuffix}`;
      case 'b2b':
        return `₹${b2bPrice.toLocaleString('en-IN')}${bm.perMonthSuffix}`;
      case 'inst':
        return `₹${institutionPrice.toLocaleString('en-IN')}${bm.perMonthSuffix}`;
      case 'fee':
        return `${leadFeePercent}% ${bm.onClosedTradesSuffix}`;
      case 'train':
        return `₹${trainingPackagePrice.toLocaleString('en-IN')}${bm.perCohortSuffix}`;
      default:
        return '';
    }
  };

  return (
    <div className="space-y-10 pb-16">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17231B] dark:text-[#ECF2EC]">
          {bm.pageTitle}
        </h1>
        <p className="text-sm text-[#4A5A4F] dark:text-[#9CB0A2] mt-1">
          {bm.pageSubtitle}
        </p>
      </div>

      {/* Unvalidated Hypothesis Notice */}
      <div className="p-4 rounded-xl bg-[#D49A2A]/12 border border-[#D49A2A]/30 flex items-start gap-3">
        <Info className="w-4 h-4 text-[#8A5A08] dark:text-[#F4CB73] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs text-[#6D4705] dark:text-[#F4CB73] leading-relaxed">
          <strong className="font-semibold">{bm.safeguardHeading} </strong>
          {bm.safeguardBody}
        </p>
      </div>

      {/* 7 Revenue Streams */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {bm.streams.map((stream) => (
          <div
            key={stream.num}
            className="rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs text-[#6B7A70] dark:text-[#9CB0A2]">
                <span className="font-mono font-semibold">{stream.num}</span>
                <span className="text-right">{stream.audience}</span>
              </div>
              <h2 className="font-display text-base font-bold text-[#17231B] dark:text-[#ECF2EC]">
                {stream.name}
              </h2>
              <p className="font-display text-lg font-bold text-[#1B4D3E] dark:text-[#A3D9B1] tabular-nums">
                {resolveStreamPrice(stream.priceTemplate)}
              </p>
            </div>
            <p className="text-xs text-[#4A5A4F] dark:text-[#B5C6BA] leading-relaxed pt-2 border-t border-[#17231B]/8 dark:border-white/8">
              {stream.limits}
            </p>
          </div>
        ))}
      </section>

      {/* Interactive Pricing-Experiment Dashboard */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-6 space-y-4">
          <h2 className="font-display text-lg font-bold">
            {bm.assumptionsTitle}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block font-semibold mb-1">{bm.fields.entPrice}</label>
              <input
                type="number"
                min={0}
                value={entrepreneurPrice}
                onChange={(e) => setEntrepreneurPrice(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 tabular-nums"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">{bm.fields.entSubs}</label>
              <input
                type="number"
                min={0}
                value={entrepreneurSubscribers}
                onChange={(e) =>
                  setEntrepreneurSubscribers(Math.max(0, Number(e.target.value) || 0))
                }
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 tabular-nums"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">{bm.fields.b2bPrice}</label>
              <input
                type="number"
                min={0}
                value={b2bPrice}
                onChange={(e) => setB2bPrice(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 tabular-nums"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">{bm.fields.b2bClients}</label>
              <input
                type="number"
                min={0}
                value={b2bClients}
                onChange={(e) => setB2bClients(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 tabular-nums"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">{bm.fields.instPrice}</label>
              <input
                type="number"
                min={0}
                value={institutionPrice}
                onChange={(e) => setInstitutionPrice(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 tabular-nums"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">{bm.fields.instClients}</label>
              <input
                type="number"
                min={0}
                value={institutionClients}
                onChange={(e) => setInstitutionClients(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 tabular-nums"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">{bm.fields.repPrice}</label>
              <input
                type="number"
                min={0}
                value={reportPrice}
                onChange={(e) => setReportPrice(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 tabular-nums"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">{bm.fields.repCount}</label>
              <input
                type="number"
                min={0}
                value={monthlyReports}
                onChange={(e) => setMonthlyReports(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 tabular-nums"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">{bm.fields.leadFeePct}</label>
              <input
                type="number"
                step="0.5"
                min={0}
                max={15}
                value={leadFeePercent}
                onChange={(e) => setLeadFeePercent(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 tabular-nums"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">{bm.fields.bulkGmv}</label>
              <input
                type="number"
                min={0}
                value={facilitatedGmv}
                onChange={(e) => setFacilitatedGmv(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 tabular-nums"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">{bm.fields.trainPrice}</label>
              <input
                type="number"
                min={0}
                value={trainingPackagePrice}
                onChange={(e) =>
                  setTrainingPackagePrice(Math.max(0, Number(e.target.value) || 0))
                }
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 tabular-nums"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">{bm.fields.avgCac}</label>
              <input
                type="number"
                min={1}
                value={cacInr}
                onChange={(e) => setCacInr(Math.max(1, Number(e.target.value) || 1))}
                className="w-full px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 tabular-nums"
              />
            </div>
          </div>
        </div>

        {/* Right: Simulated Unit Economics & Validation Plan */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-6 space-y-5">
            <h2 className="font-display text-lg font-bold">
              {bm.revMixTitle}
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">{bm.mrrLabel}</p>
                <p className="font-display text-2xl font-bold tabular-nums text-[#1B4D3E] dark:text-[#A3D9B1]">
                  ₹{Math.round(totalIllustrativeMrr).toLocaleString('en-IN')}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">{bm.arrLabel}</p>
                <p className="font-display text-2xl font-bold tabular-nums">
                  ₹{Math.round(totalIllustrativeMrr * 12).toLocaleString('en-IN')}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">{bm.ltvCacLabel}</p>
                <p className="font-display text-2xl font-bold tabular-nums">
                  {ltvCacRatio.toFixed(1)}x
                </p>
              </div>
            </div>

            <div className="space-y-2.5 text-xs pt-2 border-t border-[#17231B]/8 dark:border-white/8">
              {[
                { label: bm.mixLabels.ent, val: mrrEntrepreneur },
                { label: bm.mixLabels.b2b, val: mrrB2b },
                { label: bm.mixLabels.inst, val: mrrInstitution },
                { label: bm.mixLabels.rep, val: mrrReports },
                { label: bm.mixLabels.exch, val: mrrExchange },
                { label: bm.mixLabels.train, val: mrrTraining },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between">
                    <span>{row.label}</span>
                    <span className="font-mono tabular-nums font-semibold">
                      ₹{Math.round(row.val).toLocaleString('en-IN')}{bm.perMoShort}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded bg-[#EFECE3] dark:bg-[#0D1611] overflow-hidden">
                    <div
                      className="h-full bg-[#1B4D3E] dark:bg-[#3A9374] rounded"
                      style={{
                        width: `${Math.min(100, (row.val / Math.max(1, totalIllustrativeMrr)) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-6 space-y-3">
            <h3 className="font-display text-base font-bold">
              {bm.validationTitle}
            </h3>
            <ul className="space-y-2 text-xs text-[#4A5A4F] dark:text-[#B5C6BA]">
              {bm.validationItems.map((item) => (
                <li key={item.title} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1B4D3E] dark:text-[#A3D9B1] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>{item.title}</strong> {item.desc}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
