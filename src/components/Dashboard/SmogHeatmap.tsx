// ============================================================
// src/components/Dashboard/SmogHeatmap.tsx
// Pure SVG Spatial Smog Heatmap (Light Mode) with Hover Tooltips & WCAG Twin
// ============================================================

import { memo, useState } from 'react';
import { Map } from 'lucide-react';
import type { UrbanZone } from '@/types';
import { getAQIColor } from '@/lib/aqiCompute';

interface SmogHeatmapProps {
  zones: UrbanZone[];
  selectedZoneId: string;
  onSelectZone: (zoneId: string) => void;
}

const NODE_COORDINATES = [
  { cx: 300, cy: 160 }, // Central
  { cx: 160, cy: 75 },  // North Industrial
  { cx: 450, cy: 90 },  // Residential
  { cx: 460, cy: 235 }, // Riverside
  { cx: 170, cy: 230 }, // Transit Hub
];

export const SmogHeatmap = memo(function SmogHeatmap({
  zones,
  selectedZoneId,
  onSelectZone,
}: SmogHeatmapProps) {
  const [hoveredZone, setHoveredZone] = useState<UrbanZone | null>(null);

  return (
    <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <Map className="w-4 h-4 text-emerald-600" strokeWidth={1.5} aria-hidden="true" />
            <span>Urban Smog Heatmap &amp; Dispersion Grid</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time spatial visualization across municipal telemetry monitoring nodes
          </p>
        </div>
        {hoveredZone && (
          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-mono tabular-nums text-slate-700">
            <span className="font-semibold text-slate-900">{hoveredZone.zoneName}</span>
            <span className="text-slate-300">|</span>
            <span>PM2.5: {hoveredZone.pm25}</span>
            <span className="text-slate-300">|</span>
            <span>{hoveredZone.windSpeedKmh} km/h</span>
          </div>
        )}
      </div>

      {/* WCAG SC 1.1.1 Twin Representation Rule: Textual equivalent */}
      <ul className="sr-only" aria-label="Urban air quality heatmap description">
        {zones.map((zone) => (
          <li key={zone.zoneId}>
            Sector {zone.zoneName}: AQI is {zone.aqi}, Category {zone.category},
            PM2.5 is {zone.pm25} micrograms per cubic meter,
            dominant pollutant is {zone.dominantPollutant},
            inversion risk is {zone.inversionRisk ? 'Active hazard' : 'Normal atmospheric mixing'}.
          </li>
        ))}
      </ul>

      {/* Native SVG Heatmap Canvas (Zero external heavy chart libraries) */}
      <div className="w-full bg-slate-50 rounded-xl border border-slate-200/80 p-3 overflow-hidden relative">
        <svg
          viewBox="0 0 600 320"
          aria-hidden="true"
          role="presentation"
          className="w-full h-auto max-h-[340px]"
        >
          <defs>
            <linearGradient id="smogGridBgLight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="100%" stopColor="#F1F5F9" stopOpacity="1" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="600" height="320" fill="url(#smogGridBgLight)" rx="10" />
          {[60, 120, 180, 240].map((y) => (
            <line key={`grid-h-${y}`} x1="20" y1={y} x2="580" y2={y} stroke="#E2E8F0" strokeWidth="1" strokeDasharray="2 4" />
          ))}
          {[120, 240, 360, 480].map((x) => (
            <line key={`grid-v-${x}`} x1={x} y1="20" x2={x} y2="300" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="2 4" />
          ))}

          {/* Wind Vectors */}
          <g stroke="#94A3B8" strokeWidth="1" opacity="0.45">
            <path d="M 50 40 Q 150 20 250 50 T 450 40" fill="none" strokeDasharray="4 4" />
            <path d="M 100 160 Q 250 140 380 170 T 550 150" fill="none" strokeDasharray="4 4" />
            <path d="M 80 270 Q 220 250 360 280 T 520 260" fill="none" strokeDasharray="4 4" />
          </g>

          {/* Zone Nodes */}
          {zones.map((zone, idx) => {
            const pos = NODE_COORDINATES[idx] || { cx: 200 + idx * 60, cy: 150 };
            const color = getAQIColor(zone.aqi);
            const isSelected = zone.zoneId === selectedZoneId;

            return (
              <g
                key={zone.zoneId}
                className="cursor-pointer"
                onClick={() => onSelectZone(zone.zoneId)}
                onMouseEnter={() => setHoveredZone(zone)}
                onMouseLeave={() => setHoveredZone(null)}
              >
                <circle cx={pos.cx} cy={pos.cy} r="29" fill={color} fillOpacity={isSelected ? '0.16' : '0.09'} />
                {isSelected && (
                  <circle cx={pos.cx} cy={pos.cy} r="29" fill="none" stroke="#059669" strokeWidth="1.75" strokeDasharray="3 3" />
                )}
                <circle cx={pos.cx} cy={pos.cy} r="21" fill="#FFFFFF" stroke={color} strokeWidth="3" />
                <text
                  x={pos.cx}
                  y={pos.cy + 4}
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {zone.aqi}
                </text>
                <text
                  x={pos.cx}
                  y={pos.cy + 36}
                  textAnchor="middle"
                  fill="#334155"
                  fontSize="11"
                  fontWeight="600"
                >
                  {zone.zoneName.split(' ')[0]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 pt-3 border-t border-slate-100">
        <span className="font-medium text-slate-500">EPA Breakpoints</span>
        <div className="flex flex-wrap items-center gap-3 font-mono tabular-nums">
          <span className="flex items-center gap-1.5 text-emerald-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500" /> Good (0–50)
          </span>
          <span className="flex items-center gap-1.5 text-amber-700">
            <span className="w-2 h-2 rounded-full bg-amber-500" /> Mod (51–100)
          </span>
          <span className="flex items-center gap-1.5 text-orange-700">
            <span className="w-2 h-2 rounded-full bg-orange-500" /> Unhealthy (101–200)
          </span>
          <span className="flex items-center gap-1.5 text-purple-700">
            <span className="w-2 h-2 rounded-full bg-purple-500" /> Severe (201+)
          </span>
        </div>
      </div>
    </div>
  );
});
