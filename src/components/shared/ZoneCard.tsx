// ============================================================
// src/components/shared/ZoneCard.tsx
// Memoized urban zone status card (Light Mode) with left-edge severity bar
// Per CODING_CONVENTIONS.md §4 & ACCESSIBILITY.md §7
// ============================================================

import { memo } from 'react';
import { AlertTriangle, ArrowUpRight } from 'lucide-react';
import type { UrbanZone } from '@/types';
import { getAQIColor } from '@/lib/aqiCompute';

interface ZoneCardProps {
  zone: UrbanZone;
  isSelected: boolean;
  onSelect: (zoneId: string) => void;
}

export const ZoneCard = memo(function ZoneCard({
  zone,
  isSelected,
  onSelect,
}: ZoneCardProps) {
  const aqiColor = getAQIColor(zone.aqi);

  return (
    <div
      role="article"
      aria-label={`${zone.zoneName} air quality status`}
      className={`relative rounded-xl border p-4 pl-5 flex flex-col justify-between gap-3.5 overflow-hidden transition-colors shadow-[0_1px_2px_rgba(15,23,42,0.03)] ${
        isSelected
          ? 'bg-white border-emerald-500/60 ring-1 ring-emerald-500/20'
          : 'bg-white border-slate-200 hover:border-slate-300'
      }`}
    >
      {/* Left-edge AQI severity indicator bar */}
      <span
        className="absolute left-0 top-0 bottom-0 w-1"
        style={{ backgroundColor: aqiColor }}
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-semibold text-slate-900 text-sm leading-snug truncate">
            {zone.zoneName}
          </h3>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Primary:{' '}
            <span className="font-mono text-slate-700 font-medium">{zone.dominantPollutant}</span>
          </p>
        </div>
        <div
          className="px-2 py-0.5 rounded-md text-[11px] font-mono tabular-nums font-semibold flex items-center gap-1.5 shrink-0 bg-slate-50 border border-slate-200 text-slate-900"
        >
          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: aqiColor }} aria-hidden="true" />
          <span>{zone.aqi}</span>
        </div>
      </div>

      {/* Inline 3-metric telemetry strip */}
      <div className="grid grid-cols-3 divide-x divide-slate-200 py-2 bg-slate-50 rounded-lg border border-slate-200/80 text-center">
        <div className="px-1.5">
          <div className="text-slate-500 text-[10px] uppercase tracking-wider">PM2.5</div>
          <div className="font-mono tabular-nums text-xs font-semibold text-slate-900 mt-0.5">
            {zone.pm25}
          </div>
        </div>
        <div className="px-1.5">
          <div className="text-slate-500 text-[10px] uppercase tracking-wider">Wind</div>
          <div className="font-mono tabular-nums text-xs font-semibold text-slate-900 mt-0.5">
            {zone.windSpeedKmh}
          </div>
        </div>
        <div className="px-1.5">
          <div className="text-slate-500 text-[10px] uppercase tracking-wider">Temp</div>
          <div className="font-mono tabular-nums text-xs font-semibold text-slate-900 mt-0.5">
            {zone.temperatureC}°
          </div>
        </div>
      </div>

      {zone.inversionRisk && (
        <div className="flex items-center gap-1.5 text-[11px] text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span className="font-medium truncate">Inversion Trap</span>
        </div>
      )}

      <button
        type="button"
        onClick={() => onSelect(zone.zoneId)}
        aria-pressed={isSelected}
        className={`w-full py-1.5 px-3 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-600 ${
          isSelected
            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold'
            : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100 hover:text-slate-900'
        }`}
      >
        <span>{isSelected ? 'Active Sector' : 'Inspect Sector'}</span>
        {!isSelected && <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.5} aria-hidden="true" />}
      </button>
    </div>
  );
});
