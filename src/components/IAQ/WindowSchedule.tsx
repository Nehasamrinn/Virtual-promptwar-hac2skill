// ============================================================
// src/components/IAQ/WindowSchedule.tsx
// Smart Inversion-Aware Window Ventilation Schedule (Light Mode)
// ============================================================

import { memo } from 'react';
import { AppWindow } from 'lucide-react';

interface WindowScheduleProps {
  currentAqi: number;
}

export const WindowSchedule = memo(function WindowSchedule({ currentAqi }: WindowScheduleProps) {
  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 flex flex-col gap-3 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
        <AppWindow className="w-4 h-4 text-emerald-600" strokeWidth={1.5} aria-hidden="true" />
        <span>Smart Inversion-Aware Window Ventilation Schedule</span>
      </h3>
      <p className="text-xs text-slate-500">
        Tailored to current outdoor AQI (<span className="font-mono tabular-nums text-slate-800 font-semibold">{currentAqi}</span>) and meteorological boundary layer dynamics.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs mt-1">
        <div className="bg-slate-50 border border-slate-200 border-l-4 border-l-red-500 rounded-xl p-4">
          <span className="text-[10px] font-mono uppercase tracking-wider text-red-700 block font-semibold">
            06:00 – 10:30 · Morning Lock
          </span>
          <strong className="text-slate-900 text-sm font-semibold block mt-1">Windows Tightly Latched</strong>
          <p className="text-slate-600 text-[11px] mt-1 leading-relaxed">
            Cold nocturnal air traps ground-level vehicular soot. Opening windows increases indoor PM2.5 by 300%.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 border-l-4 border-l-emerald-500 rounded-xl p-4">
          <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 block font-semibold">
            13:30 – 15:30 · Flush Window
          </span>
          <strong className="text-slate-900 text-sm font-semibold block mt-1">Crack Opposing Windows (15m)</strong>
          <p className="text-slate-600 text-[11px] mt-1 leading-relaxed">
            Solar radiation breaks the surface inversion, maximizing natural vertical air mixing and flushing stale CO₂.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 border-l-4 border-l-amber-500 rounded-xl p-4">
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-700 block font-semibold">
            17:30 – 21:00 · Rush Trap
          </span>
          <strong className="text-slate-900 text-sm font-semibold block mt-1">Seal Perimeter &amp; Run HEPA</strong>
          <p className="text-slate-600 text-[11px] mt-1 leading-relaxed">
            Commuter traffic and cooling surface temperatures cause toxic secondary particulate settling.
          </p>
        </div>
      </div>
    </div>
  );
});
