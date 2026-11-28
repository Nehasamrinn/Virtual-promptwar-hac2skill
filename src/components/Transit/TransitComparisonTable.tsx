// ============================================================
// src/components/Transit/TransitComparisonTable.tsx
// Multi-modal transit comparison table with sticky header & right-aligned metrics
// ============================================================

import { memo } from 'react';
import type { TransitRouteComparison } from '@/types';

interface TransitComparisonTableProps {
  modalComparisons: TransitRouteComparison[];
}

export const TransitComparisonTable = memo(function TransitComparisonTable({
  modalComparisons,
}: TransitComparisonTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-white/[0.06] bg-[#090B0F]/40">
      <table className="w-full text-left text-xs text-slate-200 border-collapse">
        <caption className="sr-only">
          Comparison of transit modes by duration, PM2.5 exposure dose, carbon emissions, and health risk
        </caption>
        <thead className="sticky top-0 bg-[#171C26]/90 border-b border-white/[0.08]">
          <tr className="text-slate-400 uppercase text-[10px] tracking-wider">
            <th scope="col" className="py-3 px-4 font-semibold">Transit Mode</th>
            <th scope="col" className="py-3 px-4 text-right font-semibold">Duration</th>
            <th scope="col" className="py-3 px-4 text-right font-semibold">PM2.5 Dose</th>
            <th scope="col" className="py-3 px-4 text-right font-semibold">CO₂ Footprint</th>
            <th scope="col" className="py-3 px-4 font-semibold">Health Risk</th>
            <th scope="col" className="py-3 px-4 font-semibold">Clinical Advisory</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.06]">
          {modalComparisons.map((item) => (
            <tr
              key={item.mode}
              className={`hover:bg-white/[0.03] transition-colors ${
                item.isRecommended ? 'bg-emerald-500/[0.05]' : ''
              }`}
            >
              <td className="py-3.5 px-4">
                <div className="flex items-center gap-2">
                  {item.isRecommended && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"
                      title="Recommended Option"
                      aria-hidden="true"
                    />
                  )}
                  <span className={`font-medium ${item.isRecommended ? 'text-white' : 'text-slate-200'}`}>
                    {item.modeLabel}
                  </span>
                </div>
              </td>
              <td className="py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap text-slate-300">
                {item.durationMinutes} min
              </td>
              <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold whitespace-nowrap">
                <span
                  className={
                    item.pm25ExposureDoseUg > 40
                      ? 'text-red-400'
                      : item.pm25ExposureDoseUg > 20
                      ? 'text-amber-400'
                      : 'text-emerald-400'
                  }
                >
                  {item.pm25ExposureDoseUg} µg
                </span>
              </td>
              <td className="py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap text-slate-300">
                {item.co2EmissionsKg} kg
              </td>
              <td className="py-3.5 px-4">
                <span
                  className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-mono uppercase border ${
                    item.healthRiskRating === 'severe'
                      ? 'bg-red-500/10 text-red-400 border-red-500/25'
                      : item.healthRiskRating === 'moderate'
                      ? 'bg-amber-500/10 text-amber-400 border-amber-500/25'
                      : item.healthRiskRating === 'low'
                      ? 'bg-sky-500/10 text-sky-400 border-sky-500/25'
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
                  }`}
                >
                  {item.healthRiskRating}
                </span>
              </td>
              <td className="py-3.5 px-4 text-slate-400 max-w-xs">{item.advisory}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
