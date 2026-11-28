// ============================================================
// src/components/IAQ/DIYHackGrid.tsx
// Low-Cost & DIY Indoor Air Purification Hack Cards (Warm Orange Palette)
// ============================================================

import { memo } from 'react';
import { Lightbulb, Target } from 'lucide-react';
import { DIY_HACKS } from '@/lib/constants';

export const DIYHackGrid = memo(function DIYHackGrid() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-[#F57C00]" strokeWidth={1.5} aria-hidden="true" />
          <span>Low-Cost &amp; DIY Indoor Air Purification Hacks</span>
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Peer-reviewed open-source solutions proven to deliver high CADR at minimal household expense.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DIY_HACKS.map((hack) => (
          <div
            key={hack.id}
            className="bg-white border border-[#FDC591]/70 rounded-xl p-5 flex flex-col justify-between gap-3 hover:border-[#FFA951] transition-colors shadow-[0_1px_2px_rgba(191,54,12,0.04)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-semibold text-slate-900 text-sm">{hack.title}</h4>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#FBE9E7] text-[#BF360C] border border-[#FFA951] shrink-0 font-semibold">
                  {hack.costRating}
                </span>
              </div>
              <div className="text-xs font-mono text-[#E65100] font-medium mt-1">
                Clean Air Output: {hack.cadrDelivery}
              </div>
              <div className="text-xs text-slate-700 mt-2.5">
                <strong className="font-semibold text-slate-900">Materials:</strong> {hack.materials}
              </div>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                {hack.instructions}
              </p>
            </div>

            <div className="pt-3 border-t border-[#FBE9E7] text-[11px] text-[#E65100] font-medium flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-[#F57C00] shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>{hack.efficiencyBonus}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});
