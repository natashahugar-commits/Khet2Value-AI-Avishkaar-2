import React, { useState } from 'react';
import { Volume2, CheckCircle2, Compass } from 'lucide-react';
import { getInspirationOfTheDay, getRuralFacts } from '../data/factsData';
import { LanguageCode } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface FactsSectionProps {
  language: LanguageCode;
  onReadAloud: (text: string) => void;
  discoveredMaterials: string[];
  onLogDiscovery: (material: string) => void;
}

export const FactsSection: React.FC<FactsSectionProps> = ({
  language,
  onReadAloud,
  discoveredMaterials,
  onLogDiscovery,
}) => {
  const t = TRANSLATIONS[language];
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [discoveryInput, setDiscoveryInput] = useState('');

  const inspiration = getInspirationOfTheDay(language);
  const facts = getRuralFacts(language);

  const categories = ['All', ...Array.from(new Set(facts.map((f) => f.category)))];

  const getCategoryDisplay = (catKey: string): string => {
    if (catKey === 'All') return t.facts.allCategory;
    return facts.find((f) => f.category === catKey)?.categoryLabel ?? catKey;
  };

  const visibleFacts =
    selectedCategory === 'All'
      ? facts
      : facts.filter((f) => f.category === selectedCategory);

  const handleAddDiscovery = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = discoveryInput.trim();
    if (!cleaned) return;
    onLogDiscovery(cleaned);
    setDiscoveryInput('');
  };

  return (
    <div className="space-y-8 pb-16">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#17231B] dark:text-[#ECF2EC]">
          {t.facts.pageTitle}
        </h1>
        <p className="text-sm text-[#4A5A4F] dark:text-[#9CB0A2] mt-1">
          {t.facts.pageSubtitle}
        </p>
      </div>

      {/* Inspiration of the Day + Village Challenge */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-2xl border border-[#D49A2A]/35 bg-[#FAF4E4] dark:bg-[#1E1B11] p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[#8A5A08] dark:text-[#F4CB73]">
              {t.facts.inspirationBadge}
            </p>
            <h2 className="font-display text-xl font-bold text-[#17231B] dark:text-[#ECF2EC]">
              {inspiration.headline}
            </h2>
            <p className="text-sm text-[#4A5A4F] dark:text-[#D5D9D1] leading-relaxed">
              {inspiration.factText}
            </p>
            <p className="text-xs text-[#6B7A70] dark:text-[#A8B5AD]">
              {inspiration.practicalAction}
            </p>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-[#D49A2A]/20">
            <span className="text-xs text-[#6B7A70] dark:text-[#A8B5AD]">
              {inspiration.source}
            </span>
            <button
              type="button"
              onClick={() =>
                onReadAloud(`${inspiration.headline}. ${inspiration.factText}`)
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg bg-[#D49A2A]/20 hover:bg-[#D49A2A]/30 text-[#6D4705] dark:text-[#F4CB73] text-xs font-semibold cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.cta.readAloud}</span>
            </button>
          </div>
        </div>

        {/* Positive Village Discovery Challenge */}
        <div className="lg:col-span-5 rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1B4D3E] dark:text-[#A3D9B1]">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>{t.facts.challengeBadge}</span>
            </div>
            <h2 className="font-display text-lg font-bold">
              {t.facts.challengeTitle}
            </h2>
            <p className="text-xs text-[#4A5A4F] dark:text-[#9CB0A2] leading-relaxed">
              {t.facts.challengeDesc}
            </p>
          </div>

          <form onSubmit={handleAddDiscovery} className="space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={discoveryInput}
                onChange={(e) => setDiscoveryInput(e.target.value)}
                placeholder={t.facts.challengePlaceholder}
                aria-label={t.facts.challengeAria}
                className="flex-1 min-w-0 px-3 py-2 min-h-[40px] rounded-lg bg-[#F8F6F1] dark:bg-[#0D1611] border border-[#17231B]/15 dark:border-white/15 text-xs"
              />
              <button
                type="submit"
                disabled={!discoveryInput.trim()}
                className="px-4 py-2 min-h-[40px] rounded-lg bg-[#1B4D3E] text-white text-xs font-semibold disabled:opacity-50 cursor-pointer"
              >
                {t.facts.challengeBtn}
              </button>
            </div>

            {discoveredMaterials.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <p className="text-xs font-semibold text-[#4A5A4F] dark:text-[#9CB0A2]">
                  {t.facts.loggedDiscoveriesPrefix} ({discoveredMaterials.length})
                </p>
                <ul className="space-y-1 max-h-24 overflow-y-auto">
                  {discoveredMaterials.map((item, idx) => (
                    <li
                      key={`${item}-${idx}`}
                      className="text-xs flex items-center gap-1.5 text-[#1B4D3E] dark:text-[#A3D9B1]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-2 min-h-[36px] rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              selectedCategory === cat
                ? 'bg-[#1B4D3E] text-white dark:bg-[#2A6F59]'
                : 'bg-white dark:bg-[#142119] border border-[#17231B]/10 dark:border-white/10 text-[#4A5A4F] dark:text-[#9CB0A2]'
            }`}
          >
            {getCategoryDisplay(cat)}
          </button>
        ))}
      </div>

      {/* Verified Facts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleFacts.map((fact) => (
          <article
            key={fact.id}
            className="rounded-2xl border border-[#17231B]/10 dark:border-white/12 bg-white dark:bg-[#142119] p-6 flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#6B7A70] dark:text-[#9CB0A2]">
                {fact.categoryLabel}
              </p>
              <h3 className="font-display text-lg font-bold text-[#17231B] dark:text-[#ECF2EC]">
                {fact.headline}
              </h3>
              <p className="text-sm text-[#17231B] dark:text-[#D9E3DC] leading-relaxed">
                {fact.factText}
              </p>
              <div className="space-y-1.5 pt-2 border-t border-[#17231B]/8 dark:border-white/8 text-xs text-[#4A5A4F] dark:text-[#B5C6BA]">
                <p>
                  <strong className="text-[#17231B] dark:text-[#ECF2EC]">{t.facts.whyMattersLabel} </strong>
                  {fact.whyItMatters}
                </p>
                <p>
                  <strong className="text-[#17231B] dark:text-[#ECF2EC]">{t.facts.practicalStepLabel} </strong>
                  {fact.practicalAction}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#17231B]/8 dark:border-white/8">
              <span className="text-xs text-[#6B7A70] dark:text-[#9CB0A2]">
                {t.facts.sourceLabel} {fact.source}
              </span>
              <button
                type="button"
                onClick={() => onReadAloud(`${fact.headline}. ${fact.factText} ${fact.practicalAction}`)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg border border-[#17231B]/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5 text-xs font-semibold cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#1B4D3E] dark:text-[#A3D9B1]" aria-hidden="true" />
                <span>{t.cta.readAloud}</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
