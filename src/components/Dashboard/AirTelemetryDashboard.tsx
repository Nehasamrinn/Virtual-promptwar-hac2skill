// ============================================================
// src/components/Dashboard/AirTelemetryDashboard.tsx
// Hyperlocal AQI telemetry, EPA spectrum bar, 3-col met strip, and sparklines
// Per ACCESSIBILITY.md §3 (Twin Representation) & EFFICIENCY.md §3
// ============================================================

import { memo } from 'react';
import {
  Thermometer,
  Wind,
  AlertTriangle,
  CheckCircle2,
  Zap,
  TrendingUp,
  Lightbulb,
  Building2,
  FlaskConical,
} from 'lucide-react';
import { useAirAnalytics } from '@/hooks/useAirAnalytics';
import { Sparkline } from '@/components/shared/Sparkline';
import { ZoneCard } from '@/components/shared/ZoneCard';
import { SmogHeatmap } from './SmogHeatmap';

export const AirTelemetryDashboard = memo(function AirTelemetryDashboard() {
  const {
    zones,
    currentZone,
    selectedZoneId,
    setSelectedZoneId,
    aqiCategory,
    aqiColor,
    inversionStatus,
    pollutantBreakdown,
    simulateSmogSpike,
    simulateCleanDispersion,
  } = useAirAnalytics();

  const aqiPercent = Math.min(100, Math.max(0, (currentZone.aqi / 500) * 100));

  return (
    <section aria-label="Hyperlocal AQI Telemetry Dashboard" className="flex flex-col gap-6 fade-in">
      {/* Top Hero Telemetry Panel */}
      <div className="bg-[#11151C] border border-white/[0.07] rounded-2xl p-5 sm:p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Primary AQI Readout + EPA Spectrum Bar */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-xs">
              <span className="uppercase font-semibold tracking-wider text-slate-500">
                Active Sector
              </span>
              <span className="text-slate-600" aria-hidden="true">/</span>
              <span className="text-slate-200 font-semibold">{currentZone.zoneName}</span>
            </div>

            <div className="flex items-baseline gap-4">
              <h1
                className="text-5xl sm:text-6xl font-mono tabular-nums font-bold tracking-tight leading-none"
                style={{ color: aqiColor }}
              >
                {currentZone.aqi}
              </h1>
              <div className="flex flex-col">
                <span className="text-base sm:text-lg font-semibold text-white leading-snug">
                  {aqiCategory}
                </span>
                <span className="text-xs text-slate-400 mt-0.5">
                  Dominant Pollutant:{' '}
                  <strong className="font-mono text-slate-200 font-medium">
                    {currentZone.dominantPollutant}
                  </strong>
                </span>
              </div>
            </div>

            {/* Realistic EPA AQI Spectrum Bar (0 - 500) */}
            <div className="pt-1">
              <div className="flex items-center justify-between text-[10px] font-mono tabular-nums text-slate-500 mb-1.5">
                <span>0 Good</span>
                <span>100 Mod</span>
                <span>200 Unhealthy</span>
                <span>300 Very Unhealthy</span>
                <span>500</span>
              </div>
              <div
                className="relative h-2 w-full rounded-full"
                style={{
                  background:
                    'linear-gradient(90deg, #10b981 0%, #eab308 15%, #f97316 28%, #ef4444 40%, #a855f7 60%, #991b1b 100%)',
                }}
                role="img"
                aria-label={`EPA AQI scale marker at ${currentZone.aqi} out of 500 (${aqiCategory})`}
              >
                <span
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-white border-2 border-[#090B0F] shadow-md transition-all duration-300"
                  style={{ left: `${aqiPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right: Flattened 3-Column Meteorological & Inversion Strip */}
          <div className="lg:col-span-6 bg-[#171C26]/70 border border-white/[0.07] rounded-xl grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
            {/* 1. Temperature & Humidity */}
            <div className="p-4 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[11px] font-medium uppercase tracking-wider">Thermal / RH</span>
                <Thermometer className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div>
                <div className="text-xl font-mono tabular-nums font-semibold text-white">
                  {currentZone.temperatureC}°C
                </div>
                <div className="text-xs font-mono tabular-nums text-slate-400 mt-0.5">
                  {currentZone.humidityPercent}% RH
                </div>
              </div>
            </div>

            {/* 2. Wind Vector */}
            <div className="p-4 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-[11px] font-medium uppercase tracking-wider">Wind Vector</span>
                <Wind className="w-3.5 h-3.5 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div>
                <div className="text-xl font-mono tabular-nums font-semibold text-white">
                  {currentZone.windSpeedKmh} <span className="text-xs font-normal text-slate-400">km/h</span>
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  {currentZone.windSpeedKmh < 8 ? 'Stagnant dispersion' : 'Active ventilation'}
                </div>
              </div>
            </div>

            {/* 3. Inversion Risk */}
            <div className="p-4 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  Inversion
                </span>
                {inversionStatus.isInversion ? (
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} aria-hidden="true" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      inversionStatus.isInversion ? 'bg-amber-400' : 'bg-emerald-400'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-sm font-semibold capitalize ${
                      inversionStatus.isInversion ? 'text-amber-300' : 'text-emerald-300'
                    }`}
                  >
                    {inversionStatus.severity} Risk
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1 leading-snug line-clamp-2">
                  {inversionStatus.rationale}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Scenario-Testing Toolbar */}
        <div className="mt-5 pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 font-medium mr-1">
              <FlaskConical className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              Scenario Testing:
            </span>
            <button
              type="button"
              onClick={simulateSmogSpike}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#171C26] border border-white/[0.08] text-slate-200 hover:border-red-500/40 hover:text-red-300 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <Zap className="w-3.5 h-3.5 text-red-400" strokeWidth={1.5} aria-hidden="true" />
              <span>Simulate Winter Smog Spike (+45 AQI)</span>
            </button>
            <button
              type="button"
              onClick={simulateCleanDispersion}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#171C26] border border-white/[0.08] text-slate-200 hover:border-emerald-500/40 hover:text-emerald-300 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <Wind className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} aria-hidden="true" />
              <span>Simulate Solar Wind Cleansing (-50 AQI)</span>
            </button>
          </div>
          <span className="text-[11px] font-mono tabular-nums text-slate-500">
            Updated {new Date(currentZone.lastUpdated).toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* Grid: SVG Heatmap (Left) & Pollutant Sparklines (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <SmogHeatmap
          zones={zones}
          selectedZoneId={selectedZoneId}
          onSelectZone={setSelectedZoneId}
        />

        {/* Pollutant Sparklines Panel */}
        <div className="lg:col-span-5 bg-[#11151C] rounded-2xl border border-white/[0.07] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]">
          <div>
            <h2 className="text-base font-semibold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" strokeWidth={1.5} aria-hidden="true" />
              <span>Pollutant Trend Sparklines</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Multi-parameter gas &amp; particulate telemetry ({currentZone.zoneName})
            </p>
          </div>

          <div className="divide-y divide-white/[0.06] border border-white/[0.06] rounded-xl bg-[#090B0F]/40">
            {pollutantBreakdown.map((pollutant) => {
              const isOver = pollutant.current > pollutant.threshold;
              const isCritical = pollutant.status === 'Hazardous' || pollutant.status === 'Critical';
              const isModerate = pollutant.status === 'Unhealthy' || pollutant.status === 'Moderate';

              return (
                <div
                  key={pollutant.type}
                  className="px-3.5 py-2.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-[96px]">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-semibold text-xs text-white">{pollutant.type}</span>
                      <span className="text-[10px] font-mono text-slate-500">{pollutant.unit}</span>
                    </div>
                    <div className="text-xs font-mono tabular-nums font-medium text-slate-200 mt-0.5">
                      {pollutant.current}{' '}
                      <span className="text-[10px] text-slate-500">/ {pollutant.threshold}</span>
                    </div>
                  </div>

                  <div className="flex-1 flex justify-center">
                    <Sparkline
                      values={pollutant.history}
                      color={isOver ? '#ef4444' : '#10b981'}
                      width={124}
                      height={30}
                      label={`${pollutant.type} 7-hour trend`}
                    />
                  </div>

                  <div className="text-right min-w-[74px]">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-mono font-medium border ${
                        isCritical
                          ? 'bg-red-500/10 text-red-400 border-red-500/25'
                          : isModerate
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/25'
                          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
                      }`}
                    >
                      {pollutant.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-start gap-2.5 text-[11px] text-slate-400 bg-[#171C26]/60 rounded-xl p-3 border border-white/[0.06]">
            <Lightbulb className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
            <span>
              <strong className="text-slate-200 font-medium">Winter Smog Insight:</strong> Secondary PM2.5 formation surges when ambient humidity exceeds 75% in the presence of vehicle-emitted NO₂ and sulfur precursors.
            </span>
          </div>
        </div>
      </div>

      {/* Municipal Zone Selector Cards */}
      <div className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-white flex items-center gap-2">
          <Building2 className="w-4 h-4 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
          <span>Monitored Urban Sectors ({zones.length})</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {zones.map((zone) => (
            <ZoneCard
              key={zone.zoneId}
              zone={zone}
              isSelected={zone.zoneId === selectedZoneId}
              onSelect={setSelectedZoneId}
            />
          ))}
        </div>
      </div>
    </section>
  );
});
