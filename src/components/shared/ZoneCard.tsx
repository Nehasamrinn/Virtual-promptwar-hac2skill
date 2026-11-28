// ============================================================
// src/components/shared/ZoneCard.tsx
// Memoized urban zone status card with left-edge severity bar & tabular telemetry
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
      className={`relative rounded-xl border p-4 pl-5 flex flex-col justify-between gap-3.5 overflow-hidden transition-colors ${
        isSelected
          ? 'bg-[#171C26] border-white/[0.16] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]'
          : 'bg-[#11151C] border-white/[0.07] hover:border-white/[0.13]'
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
          <h3 className="font-semibold text-white text-sm leading-snug truncate">
            {zone.zoneName}
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Primary:{' '}
            <span className="font-mono text-slate-200 font-medium">{zone.dominantPollutant}</span>
          </p>
        </div>
        <div
          className="px-2 py-0.5 rounded-md text-[11px] font-mono tabular-nums font-semibold flex items-center gap-1.5 shrink-0 border"
          style={{
            backgroundColor: `${aqiColor}15`,
            borderColor: `${aqiColor}40`,
            color: aqiColor,
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: aqiColor }} aria-hidden="true" />
          <span>{zone.aqi}</span>
        </div>
      </div>

      {/* Inline 3-metric telemetry strip */}
      <div className="grid grid-cols-3 divide-x divide-white/[0.07] py-2 bg-[#090B0F]/60 rounded-lg border border-white/[0.05] text-center">
        <div className="px-1.5">
          <div className="text-slate-500 text-[10px] uppercase tracking-wider">PM2.5</div>
          <div className="font-mono tabular-nums text-xs font-semibold text-slate-100 mt-0.5">
            {zone.pm25}
          </div>
        </div>
        <div className="px-1.5">
          <div className="text-slate-500 text-[10px] uppercase tracking-wider">Wind</div>
          <div className="font-mono tabular-nums text-xs font-semibold text-slate-100 mt-0.5">
            {zone.windSpeedKmh}
          </div>
        </div>
        <div className="px-1.5">
          <div className="text-slate-500 text-[10px] uppercase tracking-wider">Temp</div>
          <div className="font-mono tabular-nums text-xs font-semibold text-slate-100 mt-0.5">
            {zone.temperatureC}°
          </div>
        </div>
      </div>

      {zone.inversionRisk && (
        <div className="flex items-center gap-1.5 text-[11px] text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-md border border-amber-500/20">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span className="font-medium truncate">Inversion Trap</span>
        </div>
      )}

      <button
        type="button"
        onClick={() => onSelect(zone.zoneId)}
        aria-pressed={isSelected}
        className={`w-full py-1.5 px-3 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
          isSelected
            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35'
            : 'bg-[#171C26] text-slate-300 border border-white/[0.07] hover:text-white hover:border-white/[0.15]'
        }`}
      >
        <span>{isSelected ? 'Active Sector' : 'Inspect Sector'}</span>
        {!isSelected && <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.5} aria-hidden="true" />}
      </button>
    </div>
  );
});
