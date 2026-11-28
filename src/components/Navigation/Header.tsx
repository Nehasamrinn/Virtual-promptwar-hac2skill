// ============================================================
// src/components/Navigation/Header.tsx
// Architectural header shell, live status, segmented controls, and accessible tablist
// Per DESIGN_SYSTEM.md §4 & ACCESSIBILITY.md §2
// ============================================================

import { memo } from 'react';
import {
  ShieldCheck,
  Radio,
  Clock,
  TrainFront,
  Wind,
  Users,
  Globe,
  SlidersHorizontal,
  ChevronDown,
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { TabId, Language, AccessibilityMode } from '@/types';
import { TRANSLATIONS } from '@/lib/constants';
import { getAQIColor } from '@/lib/aqiCompute';

const LANGUAGE_OPTIONS: { code: Language; short: string; label: string }[] = [
  { code: Language.English, short: 'EN', label: 'English' },
  { code: Language.Hindi, short: 'HI', label: 'हिन्दी (Hindi)' },
  { code: Language.Arabic, short: 'AR', label: 'العربية (Arabic)' },
  { code: Language.Spanish, short: 'ES', label: 'Español (Spanish)' },
];

export const Header = memo(function Header() {
  const {
    activeTab,
    setActiveTab,
    selectedZone,
    language,
    setLanguage,
    accessibilityMode,
    setAccessibilityMode,
  } = useAppContext();

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const aqiColor = getAQIColor(selectedZone.aqi);
  const isReducedMotion = accessibilityMode === AccessibilityMode.ReducedMotion;

  const tabs = [
    { id: TabId.Dashboard, label: t.tabDashboard || 'Air Telemetry', Icon: Radio },
    { id: TabId.Routine, label: t.tabRoutine || 'Routine Optimizer', Icon: Clock },
    { id: TabId.Transit, label: t.tabTransit || 'Low-Emission Transit', Icon: TrainFront },
    { id: TabId.IAQ, label: t.tabIAQ || 'Indoor Air & Hacks', Icon: Wind },
    { id: TabId.Community, label: t.tabCommunity || 'Community Action', Icon: Users },
  ];

  return (
    <header
      aria-label="AeroGuard AI application header"
      className="sticky top-0 z-40 bg-[#090B0F]/95 border-b border-white/[0.07]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Brand Mark & Live Telemetry Indicator */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-[#11151C] border border-white/[0.09] flex items-center justify-center text-emerald-400 shrink-0 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
            <ShieldCheck className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-sm font-bold text-white tracking-tight truncate">
              {t.appTitle || 'AeroGuard AI'}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 shrink-0">
              <span
                className={`w-1.5 h-1.5 rounded-full bg-emerald-400 ${isReducedMotion ? '' : 'animate-pulse'}`}
                aria-hidden="true"
              />
              LIVE
            </span>
          </div>
        </div>

        {/* Active Sector Pill + Segmented Language & A11y Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Active Zone Pill */}
          <div
            className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#11151C] border border-white/[0.07] text-xs"
            title={`Active sector: ${selectedZone.zoneName}`}
          >
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: aqiColor }}
              aria-hidden="true"
            />
            <span className="text-slate-400 truncate max-w-[140px]">{selectedZone.zoneName}</span>
            <span className="h-3 w-px bg-white/[0.08]" aria-hidden="true" />
            <span className="font-mono tabular-nums font-semibold" style={{ color: aqiColor }}>
              AQI {selectedZone.aqi}
            </span>
          </div>

          {/* Language Segmented Pill Control */}
          <div
            role="group"
            aria-label="Select Language"
            className="flex items-center gap-0.5 bg-[#11151C] border border-white/[0.07] rounded-lg p-0.5"
          >
            <Globe className="w-3.5 h-3.5 text-slate-500 mx-1.5 hidden sm:block shrink-0" strokeWidth={1.5} aria-hidden="true" />
            {LANGUAGE_OPTIONS.map((lang) => {
              const active = language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  aria-label={lang.label}
                  aria-pressed={active}
                  className={`px-2 py-1 rounded-md text-[11px] font-mono font-medium ${
                    isReducedMotion ? '' : 'transition-colors duration-150'
                  } ${
                    active
                      ? 'bg-[#171C26] text-white border border-white/[0.1]'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  {lang.short}
                </button>
              );
            })}
          </div>

          {/* Accessibility Mode Icon-Led Dropdown */}
          <div className="relative flex items-center bg-[#11151C] border border-white/[0.07] rounded-lg hover:border-white/[0.12]">
            <label htmlFor="a11y-select" className="sr-only">
              Accessibility Mode
            </label>
            <SlidersHorizontal
              className="w-3.5 h-3.5 text-slate-400 ml-2.5 pointer-events-none shrink-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <select
              id="a11y-select"
              value={accessibilityMode}
              onChange={(e) => setAccessibilityMode(e.target.value as AccessibilityMode)}
              className="appearance-none bg-transparent text-[11px] text-slate-200 font-medium pl-1.5 pr-7 py-1.5 rounded-lg focus:outline-none cursor-pointer"
            >
              <option value={AccessibilityMode.Standard} className="bg-[#11151C] text-white">Default</option>
              <option value={AccessibilityMode.HighContrast} className="bg-[#11151C] text-white">High Contrast</option>
              <option value={AccessibilityMode.ReducedMotion} className="bg-[#11151C] text-white">Reduced Motion</option>
              <option value={AccessibilityMode.ScreenReader} className="bg-[#11151C] text-white">Screen Reader</option>
            </select>
            <ChevronDown
              className="w-3 h-3 text-slate-500 mr-2 pointer-events-none absolute right-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Modern Underline / Pill Navigation Bar */}
      <nav aria-label="Main application tabs" className="max-w-7xl mx-auto px-4 sm:px-6 border-t border-white/[0.05]">
        <div role="tablist" aria-label="Main navigation panels" className="flex items-center gap-1 overflow-x-auto scrollbar-none">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const IconComponent = tab.Icon;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-3.5 py-2.5 text-xs font-medium whitespace-nowrap focus:outline-none ${
                  isReducedMotion ? '' : 'transition-colors duration-150'
                } ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <IconComponent
                  className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
                {isActive && (
                  <span
                    className={`absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-emerald-400 ${
                      isReducedMotion ? '' : 'transition-all duration-200'
                    }`}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
});
