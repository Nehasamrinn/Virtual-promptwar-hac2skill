// ============================================================
// src/components/Navigation/Header.tsx
// Architectural header (Warm Orange Palette), quick sector switcher & tablist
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
  MapPin,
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
    zones,
    selectedZone,
    setSelectedZoneId,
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
      aria-label="Hawa AI application header"
      className="sticky top-0 z-40 bg-white/95 border-b border-[#FDC591]/50 shadow-[0_1px_2px_rgba(191,54,12,0.04)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Brand Mark & Live Telemetry Indicator */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-[#FBE9E7] border border-[#FDC591] flex items-center justify-center text-[#E65100] shrink-0">
            <ShieldCheck className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-sm font-bold text-slate-900 tracking-tight truncate">
              {t.appTitle || 'Hawa AI'}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold tracking-wider bg-[#FBE9E7] text-[#BF360C] border border-[#FDC591] shrink-0">
              <span
                className={`w-1.5 h-1.5 rounded-full bg-[#F57C00] ${isReducedMotion ? '' : 'animate-pulse'}`}
                aria-hidden="true"
              />
              LIVE
            </span>
          </div>
        </div>

        {/* Quick Sector Switcher + Segmented Language & A11y Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Interactive Quick Sector Switcher */}
          <div className="hidden lg:flex items-center relative bg-[#FBE9E7]/70 border border-[#FDC591]/80 rounded-lg hover:border-[#FFA951]">
            <label htmlFor="header-zone-select" className="sr-only">
              Active Monitoring Sector
            </label>
            <MapPin className="w-3.5 h-3.5 text-[#E65100] ml-2.5 shrink-0 pointer-events-none" strokeWidth={1.5} aria-hidden="true" />
            <select
              id="header-zone-select"
              value={selectedZone.zoneId}
              onChange={(e) => setSelectedZoneId(e.target.value)}
              className="appearance-none bg-transparent text-xs font-medium text-slate-800 pl-1.5 pr-6 py-1.5 focus:outline-none cursor-pointer max-w-[160px] truncate"
            >
              {zones.map((z) => (
                <option key={z.zoneId} value={z.zoneId}>
                  {z.zoneName}
                </option>
              ))}
            </select>
            <span className="h-3.5 w-px bg-[#FDC591]" aria-hidden="true" />
            <span className="px-2.5 py-1 text-[11px] font-mono tabular-nums font-semibold text-slate-900 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: aqiColor }} aria-hidden="true" />
              AQI {selectedZone.aqi}
            </span>
          </div>

          {/* Language Segmented Pill Control */}
          <div
            role="group"
            aria-label="Select Language"
            className="flex items-center gap-0.5 bg-[#FBE9E7]/70 border border-[#FDC591]/80 rounded-lg p-0.5"
          >
            <Globe className="w-3.5 h-3.5 text-[#E65100] mx-1.5 hidden sm:block shrink-0" strokeWidth={1.5} aria-hidden="true" />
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
                      ? 'bg-[#F57C00] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#BF360C] border border-transparent'
                  }`}
                >
                  {lang.short}
                </button>
              );
            })}
          </div>

          {/* Accessibility Mode Icon-Led Dropdown */}
          <div className="relative flex items-center bg-[#FBE9E7]/70 border border-[#FDC591]/80 rounded-lg hover:border-[#FFA951]">
            <label htmlFor="a11y-select" className="sr-only">
              Accessibility Mode
            </label>
            <SlidersHorizontal
              className="w-3.5 h-3.5 text-[#E65100] ml-2.5 pointer-events-none shrink-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <select
              id="a11y-select"
              value={accessibilityMode}
              onChange={(e) => setAccessibilityMode(e.target.value as AccessibilityMode)}
              className="appearance-none bg-transparent text-[11px] text-slate-800 font-medium pl-1.5 pr-7 py-1.5 rounded-lg focus:outline-none cursor-pointer"
            >
              <option value={AccessibilityMode.Standard}>Default</option>
              <option value={AccessibilityMode.HighContrast}>High Contrast</option>
              <option value={AccessibilityMode.ReducedMotion}>Reduced Motion</option>
              <option value={AccessibilityMode.ScreenReader}>Screen Reader</option>
            </select>
            <ChevronDown
              className="w-3 h-3 text-[#E65100] mr-2 pointer-events-none absolute right-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Modern Underline Navigation Bar */}
      <nav aria-label="Main application tabs" className="max-w-7xl mx-auto px-4 sm:px-6 border-t border-[#FBE9E7]">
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
                    ? 'text-[#BF360C] font-semibold'
                    : 'text-slate-600 hover:text-[#E65100]'
                }`}
              >
                <IconComponent
                  className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#F57C00]' : 'text-slate-400'}`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
                {isActive && (
                  <span
                    className={`absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-[#F57C00] ${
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
