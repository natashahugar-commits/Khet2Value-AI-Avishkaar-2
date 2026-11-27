import React from 'react';
import {
  Mic,
  ArrowRight,
  FileCheck2,
  Calculator,
  Store,
  BookOpen,
  BarChart3,
  Briefcase,
  Play,
  Sprout,
} from 'lucide-react';
import { LanguageCode, NavSection, WastePassport } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { HERO_IMAGE_URL } from '../data/demoAndCatalog';

interface OverviewPageProps {
  language: LanguageCode;
  onNavigate: (section: NavSection) => void;
  onOpenMitra: () => void;
  onRunHackathonDemo: () => void;
  userPassports: WastePassport[];
  userListingsCount: number;
  activePassport: WastePassport;
}

export const OverviewPage: React.FC<OverviewPageProps> = ({
  language,
  onNavigate,
  onOpenMitra,
  onRunHackathonDemo,
  userPassports,
  userListingsCount,
  activePassport,
}) => {
  const t = TRANSLATIONS[language];

  const totalUserKg = userPassports.reduce((sum, p) => sum + p.quantityKg, 0);
  const kgUnit = language === 'kn' ? 'ಕೆಜಿ' : language === 'hi' ? 'किग्रा' : 'kg';

  const workflowModules: {
    id: NavSection;
    index: string;
    title: string;
    description: string;
    actionLabel: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'passport',
      index: '01.',
      title: t.overview.modules.passport.title,
      description: t.overview.modules.passport.desc,
      actionLabel: t.overview.modules.passport.action,
      icon: <FileCheck2 className="w-5 h-5 text-[#1B4D3E] dark:text-[#A3D9B1]" aria-hidden="true" />,
    },
    {
      id: 'profit-lab',
      index: '02.',
      title: t.overview.modules.profitLab.title,
      description: t.overview.modules.profitLab.desc,
      actionLabel: t.overview.modules.profitLab.action,
      icon: <Calculator className="w-5 h-5 text-[#1B4D3E] dark:text-[#A3D9B1]" aria-hidden="true" />,
    },
    {
      id: 'exchange',
      index: '03.',
      title: t.overview.modules.exchange.title,
      description: t.overview.modules.exchange.desc,
      actionLabel: t.overview.modules.exchange.action,
      icon: <Store className="w-5 h-5 text-[#1B4D3E] dark:text-[#A3D9B1]" aria-hidden="true" />,
    },
    {
      id: 'facts',
      index: '04.',
      title: t.overview.modules.facts.title,
      description: t.overview.modules.facts.desc,
      actionLabel: t.overview.modules.facts.action,
      icon: <BookOpen className="w-5 h-5 text-[#1B4D3E] dark:text-[#A3D9B1]" aria-hidden="true" />,
    },
    {
      id: 'impact',
      index: '05.',
      title: t.overview.modules.impact.title,
      description: t.overview.modules.impact.desc,
      actionLabel: t.overview.modules.impact.action,
      icon: <BarChart3 className="w-5 h-5 text-[#1B4D3E] dark:text-[#A3D9B1]" aria-hidden="true" />,
    },
    {
      id: 'business-model',
      index: '06.',
      title: t.overview.modules.businessModel.title,
      description: t.overview.modules.businessModel.desc,
      actionLabel: t.overview.modules.businessModel.action,
      icon: <Briefcase className="w-5 h-5 text-[#1B4D3E] dark:text-[#A3D9B1]" aria-hidden="true" />,
    },
  ];

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between py-2">
          <div className="space-y-5">
            <p className="text-xs font-medium text-[#8A5A08] dark:text-[#F0C15A] tracking-wide">
              {t.hero.kicker}
            </p>
            <h1
              className="font-display font-bold tracking-tight text-[#17231B] dark:text-[#ECF2EC] leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
            >
              {t.hero.title}
            </h1>
            <p className="text-base sm:text-lg text-[#4A5A4F] dark:text-[#B5C6BA] leading-relaxed max-w-xl">
              {t.hero.subtitle}
            </p>
            <p className="text-sm font-medium text-[#1B4D3E] dark:text-[#A3D9B1]">
              “{t.tagline}”
            </p>
          </div>

          <div className="pt-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenMitra}
                className="inline-flex items-center gap-2.5 px-5 py-3 min-h-[48px] rounded-xl bg-[#1B4D3E] hover:bg-[#153D31] dark:bg-[#2A6F59] dark:hover:bg-[#33856B] text-white font-semibold text-sm whitespace-nowrap cursor-pointer transition-colors"
              >
                <Mic className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.cta.talkToMitra}</span>
              </button>

              <button
                type="button"
                onClick={onRunHackathonDemo}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] rounded-xl bg-[#D49A2A]/18 hover:bg-[#D49A2A]/28 border border-[#D49A2A]/35 text-[#6D4705] dark:text-[#F4CB73] font-semibold text-sm whitespace-nowrap cursor-pointer transition-colors"
              >
                <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.cta.runDemo}</span>
              </button>
            </div>
            <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">{t.hero.demoNote}</p>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#17231B]/12 dark:border-white/12 min-h-[320px] lg:min-h-[420px] bg-gradient-to-br from-[#1B4D3E] to-[#3B5E3C]">
          <img
            src={HERO_IMAGE_URL}
            alt={t.hero.imageAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full lg:h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex flex-col justify-end p-6">
            <p className="text-xs text-[#F4CB73] font-medium mb-1">
              {t.hero.activeBatchLabel} · {activePassport.batchCode}
            </p>
            <p className="text-white font-display text-lg sm:text-xl font-semibold">
              {activePassport.materialName} — <span className="tabular-nums">{activePassport.quantityKg} {kgUnit}</span> ({activePassport.district})
            </p>
            <p className="text-white/80 text-xs mt-1">
              {activePassport.isSample ? t.disclaimers.sampleTag : t.disclaimers.userTag} · {t.hero.pathwaysEvaluatedSuffix}
            </p>
          </div>
        </div>
      </section>

      {/* 4-Column Summary KPI Strip */}
      <section
        aria-label={t.overview.modulesTitle}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#17231B]/10 dark:border-white/12 rounded-2xl bg-white dark:bg-[#142119] divide-y sm:divide-y-0 sm:divide-x divide-[#17231B]/10 dark:divide-white/10"
      >
        <div className="p-5 space-y-1">
          <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">{t.overview.kpiLanguagesTitle}</p>
          <p className="font-display text-2xl font-bold tabular-nums text-[#17231B] dark:text-[#ECF2EC]">
            {t.overview.kpiLanguagesValue}
          </p>
          <p className="text-xs text-[#4A5A4F] dark:text-[#9CB0A2]">{t.overview.kpiLanguagesSub}</p>
        </div>
        <div className="p-5 space-y-1">
          <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">{t.overview.kpiDemoTitle}</p>
          <p className="font-display text-2xl font-bold tabular-nums text-[#17231B] dark:text-[#ECF2EC]">
            {t.overview.kpiDemoValue}
          </p>
          <p className="text-xs text-[#4A5A4F] dark:text-[#9CB0A2]">{t.overview.kpiDemoSub}</p>
        </div>
        <div className="p-5 space-y-1">
          <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">{t.overview.kpiUserBatchesTitle}</p>
          <p className="font-display text-2xl font-bold tabular-nums text-[#17231B] dark:text-[#ECF2EC]">
            {userPassports.length}{' '}
            <span className="text-sm font-normal text-[#6B7A70] dark:text-[#9CB0A2]">
              ({totalUserKg.toLocaleString('en-IN')} {kgUnit})
            </span>
          </p>
          <p className="text-xs text-[#4A5A4F] dark:text-[#9CB0A2]">{t.overview.kpiUserBatchesSub}</p>
        </div>
        <div className="p-5 space-y-1">
          <p className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">{t.overview.kpiUserExchangeTitle}</p>
          <p className="font-display text-2xl font-bold tabular-nums text-[#17231B] dark:text-[#ECF2EC]">
            {userListingsCount}
          </p>
          <p className="text-xs text-[#4A5A4F] dark:text-[#9CB0A2]">{t.overview.kpiUserExchangeSub}</p>
        </div>
      </section>

      {/* Hackathon Guided Walkthrough Banner */}
      <section className="rounded-2xl border border-[#1B4D3E]/20 dark:border-[#A3D9B1]/20 bg-[#EDF3EE] dark:bg-[#13231A] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#1B4D3E] dark:text-[#A3D9B1]">
            <Sprout className="w-4 h-4" aria-hidden="true" />
            <span>{t.overview.walkthroughBadge}</span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#17231B] dark:text-[#ECF2EC]">
            {t.overview.walkthroughTitle}
          </h2>
          <p className="text-sm text-[#4A5A4F] dark:text-[#B5C6BA] leading-relaxed">
            {t.overview.walkthroughDesc}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRunHackathonDemo}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#1B4D3E] hover:bg-[#153D31] dark:bg-[#2A6F59] text-white text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors"
          >
            <Play className="w-4 h-4" aria-hidden="true" />
            <span>{t.overview.walkthroughPrimaryBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('passport')}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl border border-[#17231B]/18 dark:border-white/18 bg-white dark:bg-[#192B20] hover:bg-black/5 dark:hover:bg-white/5 text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors"
          >
            <span>{t.overview.walkthroughSecondaryBtn}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Core Platform Capabilities Grid */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#17231B] dark:text-[#ECF2EC]">
              {t.overview.modulesTitle}
            </h2>
            <p className="text-sm text-[#4A5A4F] dark:text-[#9CB0A2]">
              {t.overview.modulesSubtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {workflowModules.map((mod) => (
            <div
              key={mod.id}
              className="rounded-2xl border border-[#17231B]/10 dark:border-white/10 bg-white dark:bg-[#142119] p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#6B7A70] dark:text-[#9CB0A2]">
                    {mod.index}
                  </span>
                  {mod.icon}
                </div>
                <h3 className="font-display text-lg font-bold text-[#17231B] dark:text-[#ECF2EC]">
                  {mod.title}
                </h3>
                <p className="text-sm text-[#4A5A4F] dark:text-[#B5C6BA] leading-relaxed">
                  {mod.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4D3E] dark:text-[#A3D9B1] hover:underline self-start cursor-pointer"
              >
                <span>{mod.actionLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
