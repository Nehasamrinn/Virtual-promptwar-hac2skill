// ============================================================
// src/App.tsx
// Thin AppShell Router and Layout Orchestrator (Warm Orange Palette)
// Per ARCHITECTURE_PATTERNS.md §2.1 & ACCESSIBILITY.md §2
// ============================================================

import { memo } from 'react';
import { AppContextProvider, useAppContext } from '@/context/AppContext';
import { TabId } from '@/types';
import { Header } from '@/components/Navigation/Header';
import { AlertBanner } from '@/components/shared/AlertBanner';
import { AirTelemetryDashboard } from '@/components/Dashboard/AirTelemetryDashboard';
import { DailyRoutineOptimizer } from '@/components/Routine/DailyRoutineOptimizer';
import { TransitPlanner } from '@/components/Transit/TransitPlanner';
import { IAQCenter } from '@/components/IAQ/IAQCenter';
import { CommunityHub } from '@/components/Community/CommunityHub';

const AppShell = memo(function AppShell() {
  const { activeTab, alerts, dismissAlert, accessibilityMode } = useAppContext();

  return (
    <div
      className={`min-h-screen bg-[#FDF5F1] text-slate-900 flex flex-col justify-between ${
        accessibilityMode === 'high-contrast' ? 'contrast-125' : ''
      } ${accessibilityMode === 'reduced-motion' ? '[&_*]:!transition-none [&_*]:!animate-none' : ''}`}
    >
      {/* 1. Header with Tab Navigation */}
      <Header />

      {/* 2. Global Alert Banner Overlay */}
      <AlertBanner alerts={alerts} onDismiss={dismissAlert} />

      {/* 3. Primary Semantic Landmark Viewport */}
      <main
        id="main-content"
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        tabIndex={-1}
        className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex-1 focus:outline-none"
      >
        {activeTab === TabId.Dashboard && <AirTelemetryDashboard />}
        {activeTab === TabId.Routine && <DailyRoutineOptimizer />}
        {activeTab === TabId.Transit && <TransitPlanner />}
        {activeTab === TabId.IAQ && <IAQCenter />}
        {activeTab === TabId.Community && <CommunityHub />}
      </main>

      {/* 4. Footer Landmark */}
      <footer
        aria-label="Application footer"
        className="border-t border-[#FDC591]/50 bg-white py-5 text-xs text-slate-500"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-semibold text-[#BF360C]">Hawa AI</span>
            <span className="text-[#FDC591]" aria-hidden="true">/</span>
            <span>WCAG 2.2 Level AA</span>
            <span className="text-[#FDC591]" aria-hidden="true">/</span>
            <span>EPA Breakpoints Standardized</span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 text-slate-500">
            <span className="font-mono text-[11px]">Gemini 3.1 Flash Lite</span>
            <span className="text-[#FDC591]" aria-hidden="true">/</span>
            <span>Zero-Trust Architecture</span>
          </div>
        </div>
      </footer>
    </div>
  );
});

export default function App() {
  return (
    <AppContextProvider>
      <AppShell />
    </AppContextProvider>
  );
}
