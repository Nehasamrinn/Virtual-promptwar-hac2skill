// ============================================================
// src/components/Transit/TransitComparisonTable.tsx
// Multi-modal transit comparison table (Warm Orange Palette)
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
    <div className="overflow-x-auto rounded-xl border border-[#FDC591]/70 bg-white">
      <table className="w-full text-left text-xs text-slate-700 border-collapse">
        <caption className="sr-only">
          Comparison of transit modes by duration, PM2.5 exposure dose, carbon emissions, and health risk
        </caption>
        <thead className="sticky top-0 bg-[#FBE9E7]/70 border-b border-[#FDC591]/70">
          <tr className="text-[#BF360C] uppercase text-[10px] tracking-wider">
            <th scope="col" className="py-3 px-4 font-semibold">Transit Mode</th>
            <th scope="col" className="py-3 px-4 text-right font-semibold">Duration</th>
            <th scope="col" className="py-3 px-4 text-right font-semibold">PM2.5 Dose</th>
            <th scope="col" className="py-3 px-4 text-right font-semibold">CO₂ Footprint</th>
            <th scope="col" className="py-3 px-4 font-semibold">Health Risk</th>
            <th scope="col" className="py-3 px-4 font-semibold">Clinical Advisory</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#FDC591]/40">
          {modalComparisons.map((item) => (
            <tr
              key={item.mode}
              className={`hover:bg-[#FBE9E7]/35 transition-colors ${
                item.isRecommended ? 'bg-[#FBE9E7]/50' : ''
              }`}
            >
              <td className="py-3.5 px-4">
                <div className="flex items-center gap-2">
                  {item.isRecommended && (
                    <span
                      className="w-2 h-2 rounded-full bg-[#F57C00] shrink-0"
                      title="Recommended Option"
                      aria-hidden="true"
                    />
                  )}
                  <span className={`font-medium ${item.isRecommended ? 'text-[#BF360C] font-semibold' : 'text-slate-800'}`}>
                    {item.modeLabel}
                  </span>
                </div>
              </td>
              <td className="py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap text-slate-600">
                {item.durationMinutes} min
              </td>
              <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold whitespace-nowrap">
                <span
                  className={
                    item.pm25ExposureDoseUg > 40
                      ? 'text-[#BF360C]'
                      : item.pm25ExposureDoseUg > 20
                      ? 'text-[#E65100]'
                      : 'text-emerald-700'
                  }
                >
                  {item.pm25ExposureDoseUg} µg
                </span>
              </td>
              <td className="py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap text-slate-600">
                {item.co2EmissionsKg} kg
              </td>
              <td className="py-3.5 px-4">
                <span
                  className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-mono uppercase border ${
                    item.healthRiskRating === 'severe'
                      ? 'bg-[#FBE9E7] text-[#BF360C] border-[#BF360C]/35'
                      : item.healthRiskRating === 'moderate'
                      ? 'bg-[#FDC591]/35 text-[#E65100] border-[#FFA951]'
                      : item.healthRiskRating === 'low'
                      ? 'bg-[#FBE9E7]/60 text-[#F57C00] border-[#FDC591]'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  }`}
                >
                  {item.healthRiskRating}
                </span>
              </td>
              <td className="py-3.5 px-4 text-slate-600 max-w-xs">{item.advisory}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
