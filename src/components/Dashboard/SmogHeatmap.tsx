// ============================================================
// src/components/Dashboard/SmogHeatmap.tsx
// Pure SVG Spatial Smog Heatmap (Warm Orange Palette) with Hover Tooltips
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
    <div className="lg:col-span-7 bg-white rounded-2xl border border-[#FDC591]/70 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[0_1px_2px_rgba(191,54,12,0.04)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <Map className="w-4 h-4 text-[#F57C00]" strokeWidth={1.5} aria-hidden="true" />
            <span>Urban Smog Heatmap &amp; Dispersion Grid</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time spatial visualization across municipal telemetry monitoring nodes
          </p>
        </div>
        {hoveredZone && (
          <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#FBE9E7] border border-[#FDC591] text-[11px] font-mono tabular-nums text-[#BF360C]">
            <span className="font-semibold">{hoveredZone.zoneName}</span>
            <span className="text-[#FFA951]">|</span>
            <span>PM2.5: {hoveredZone.pm25}</span>
            <span className="text-[#FFA951]">|</span>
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
      <div className="w-full bg-[#FBE9E7]/40 rounded-xl border border-[#FDC591]/60 p-3 overflow-hidden relative">
        <svg
          viewBox="0 0 600 320"
          aria-hidden="true"
          role="presentation"
          className="w-full h-auto max-h-[340px]"
        >
          <defs>
            <linearGradient id="smogGridBgOrange" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="100%" stopColor="#FBE9E7" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="600" height="320" fill="url(#smogGridBgOrange)" rx="10" />
          {[60, 120, 180, 240].map((y) => (
            <line key={`grid-h-${y}`} x1="20" y1={y} x2="580" y2={y} stroke="#FDC591" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2 4" />
          ))}
          {[120, 240, 360, 480].map((x) => (
            <line key={`grid-v-${x}`} x1={x} y1="20" x2={x} y2="300" stroke="#FDC591" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2 4" />
          ))}

          {/* Wind Vectors */}
          <g stroke="#E65100" strokeWidth="1" opacity="0.25">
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
                  <circle cx={pos.cx} cy={pos.cy} r="29" fill="none" stroke="#F57C00" strokeWidth="2" strokeDasharray="3 3" />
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
                  fill="#BF360C"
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

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 pt-3 border-t border-[#FBE9E7]">
        <span className="font-medium text-slate-500">EPA Breakpoints</span>
        <div className="flex flex-wrap items-center gap-3 font-mono tabular-nums">
          <span className="flex items-center gap-1.5 text-emerald-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500" /> Good (0–50)
          </span>
          <span className="flex items-center gap-1.5 text-[#E65100]">
            <span className="w-2 h-2 rounded-full bg-[#FFA951]" /> Mod (51–100)
          </span>
          <span className="flex items-center gap-1.5 text-[#F57C00]">
            <span className="w-2 h-2 rounded-full bg-[#FB8C00]" /> Unhealthy (101–200)
          </span>
          <span className="flex items-center gap-1.5 text-[#BF360C]">
            <span className="w-2 h-2 rounded-full bg-[#BF360C]" /> Severe (201+)
          </span>
        </div>
      </div>
    </div>
  );
});
