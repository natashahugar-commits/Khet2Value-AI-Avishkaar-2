import React from 'react';
import { Mic, Moon, Sun, Play } from 'lucide-react';
import { LanguageCode, NavSection } from '../types';
import { SUPPORTED_LANGUAGES, TRANSLATIONS } from '../i18n/translations';

interface TopNavProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  isDark: boolean;
  onToggleDark: () => void;
  onOpenMitra: () => void;
  onRunHackathonDemo: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeSection,
  onNavigate,
  language,
  onLanguageChange,
  isDark,
  onToggleDark,
  onOpenMitra,
  onRunHackathonDemo,
}) => {
  const t = TRANSLATIONS[language];

  const primaryLinks: { id: NavSection; label: string }[] = [
    { id: 'overview', label: t.nav.overview },
    { id: 'passport', label: t.nav.passport },
    { id: 'profit-lab', label: t.nav.profitLab },
    { id: 'exchange', label: t.nav.exchange },
    { id: 'impact', label: t.nav.impact },
  ];

  const secondaryLinks: { id: NavSection; label: string }[] = [
    { id: 'facts', label: t.nav.facts },
    { id: 'business-model', label: t.nav.businessModel },
  ];

  return (
    <div className="no-print sticky top-0 z-40 bg-[#F8F6F1]/95 dark:bg-[#0D1611]/95 backdrop-blur-md border-b border-[#17231B]/10 dark:border-[#ECF2EC]/12">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#1B4D3E] dark:text-[#A3D9B1] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1B4D3E] rounded cursor-pointer"
        >
          {t.brandName}
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label={t.nav.primaryNavAria} className="hidden lg:flex items-center gap-6">
          {primaryLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#1B4D3E] dark:border-[#D49A2A] text-[#17231B] dark:text-[#ECF2EC]'
                    : 'border-transparent text-[#4A5A4F] dark:text-[#9CB0A2] hover:text-[#17231B] dark:hover:text-[#ECF2EC]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action CTA */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenMitra}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#1B4D3E] hover:bg-[#153D31] dark:bg-[#2A6F59] dark:hover:bg-[#33856B] text-white text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Mic className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.cta.talkToMitra}</span>
          </button>
        </div>
      </header>

      {/* Workspace Utility Toolbar (below header) */}
      <div className="border-t border-[#17231B]/6 dark:border-[#ECF2EC]/8 bg-[#F2EFE7]/80 dark:bg-[#121E17]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
          {/* Mobile / Compact navigation + Secondary workspace pages */}
          <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-0.5 sm:pb-0">
            {primaryLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={`mobile-${item.id}`}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`lg:hidden px-3 py-1.5 min-h-[36px] rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1B4D3E] text-white dark:bg-[#2A6F59]'
                      : 'text-[#4A5A4F] dark:text-[#A4B7AA] hover:bg-[#17231B]/5 dark:hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <span className="lg:hidden h-4 w-px bg-[#17231B]/15 dark:bg-white/15 mx-1 shrink-0" aria-hidden="true" />
            {secondaryLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`px-3 py-1.5 min-h-[36px] rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#FFFFFF] dark:bg-[#1D2D23] text-[#17231B] dark:text-[#ECF2EC] border border-[#17231B]/12 dark:border-white/15'
                      : 'text-[#4A5A4F] dark:text-[#9CB0A2] hover:text-[#17231B] dark:hover:text-[#ECF2EC]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Language selector, Hackathon Demo launcher, and Theme toggle */}
          <div className="flex items-center gap-2 ml-auto shrink-0">
            <button
              type="button"
              onClick={onRunHackathonDemo}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-md bg-[#D49A2A]/15 hover:bg-[#D49A2A]/25 text-[#8A5A08] dark:text-[#F0C15A] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{t.cta.runDemo}</span>
              <span className="sm:hidden">{t.nav.demoShort}</span>
            </button>

            <div
              role="group"
              aria-label={t.nav.langGroupAria}
              className="inline-flex items-center p-0.5 rounded-md bg-[#E6E1D6] dark:bg-[#19281F] border border-[#17231B]/8 dark:border-white/10"
            >
              {SUPPORTED_LANGUAGES.map((lang) => {
                const selected = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => onLanguageChange(lang.code)}
                    className={`px-2.5 py-1 min-h-[32px] rounded text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      selected
                        ? 'bg-white dark:bg-[#273D30] text-[#17231B] dark:text-white shadow-xs'
                        : 'text-[#4A5A4F] dark:text-[#9CB0A2] hover:text-[#17231B] dark:hover:text-white'
                    }`}
                  >
                    {lang.nativeLabel}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onToggleDark}
              aria-label={isDark ? t.nav.switchToLight : t.nav.switchToDark}
              title={isDark ? t.nav.switchToLight : t.nav.switchToDark}
              className="p-2 min-h-[36px] min-w-[36px] rounded-md border border-[#17231B]/12 dark:border-white/12 text-[#4A5A4F] dark:text-[#C4D3C8] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
