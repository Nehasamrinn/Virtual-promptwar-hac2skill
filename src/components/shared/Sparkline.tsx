// ============================================================
// src/components/shared/Sparkline.tsx
// Pure native SVG sparkline renderer with gradient area fill & min/max markers
// Per EFFICIENCY.md §3 & ACCESSIBILITY.md §3
// ============================================================

import { memo, useId } from 'react';

interface SparklineProps {
  values: number[];
  color?: string;
  width?: number;
  height?: number;
  label?: string;
}

export const Sparkline = memo(function Sparkline({
  values,
  color = '#10b981',
  width = 160,
  height = 36,
  label = 'Trend sparkline',
}: SparklineProps) {
  const gradId = useId();

  if (!values || values.length === 0) {
    return <span className="text-xs text-slate-500">No telemetry data</span>;
  }

  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const range = max - min || 1;
  const step = width / Math.max(1, values.length - 1);

  const points = values.map((v, i) => ({
    x: i * step,
    y: height - ((v - min) / range) * (height - 8) - 4,
  }));

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L${points[points.length - 1].x.toFixed(1)},${height} L${points[0].x.toFixed(1)},${height} Z`;
  const lastPoint = points[points.length - 1];

  return (
    <div className="relative inline-flex items-center">
      {/* Screen-reader only twin representation */}
      <span className="sr-only">
        {label}: values ranging from {min} to {max}, latest reading {values[values.length - 1]}
      </span>
      {/* Visual SVG marked aria-hidden */}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        aria-hidden="true"
        role="presentation"
        className="overflow-visible"
        style={{ width: `${width}px`, height: `${height}px` }}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.24" />
            <stop offset="100%" stopColor={color} stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Subtle min/max reference rails */}
        <line x1={0} y1={4} x2={width} y2={4} stroke="rgba(255,255,255,0.06)" strokeWidth={1} strokeDasharray="2 3" />
        <line x1={0} y1={height - 4} x2={width} y2={height - 4} stroke="rgba(255,255,255,0.06)" strokeWidth={1} strokeDasharray="2 3" />

        {/* Area fill */}
        <path d={areaPath} fill={`url(#${gradId})`} />

        {/* Trend line */}
        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Endpoint pulse ring + dot */}
        <circle cx={lastPoint.x} cy={lastPoint.y} r={4.5} fill={color} fillOpacity={0.22} />
        <circle cx={lastPoint.x} cy={lastPoint.y} r={2.25} fill={color} />
      </svg>
    </div>
  );
});
