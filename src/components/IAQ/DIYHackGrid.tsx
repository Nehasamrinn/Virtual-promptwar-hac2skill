// ============================================================
// src/components/IAQ/DIYHackGrid.tsx
// Low-Cost & DIY Indoor Air Purification Hack Cards
// ============================================================

import { memo } from 'react';
import { Lightbulb, Target } from 'lucide-react';
import { DIY_HACKS } from '@/lib/constants';

export const DIYHackGrid = memo(function DIYHackGrid() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-base font-semibold text-white flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-amber-400" strokeWidth={1.5} aria-hidden="true" />
          <span>Low-Cost &amp; DIY Indoor Air Purification Hacks</span>
        </h3>
        <p className="text-xs text-slate-400 mt-0.5">
          Peer-reviewed open-source solutions proven to deliver high CADR at minimal household expense.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DIY_HACKS.map((hack) => (
          <div
            key={hack.id}
            className="bg-[#11151C] border border-white/[0.07] rounded-xl p-5 flex flex-col justify-between gap-3 hover:border-white/[0.13] transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-semibold text-white text-sm">{hack.title}</h4>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 shrink-0">
                  {hack.costRating}
                </span>
              </div>
              <div className="text-xs font-mono text-emerald-400 font-medium mt-1">
                Clean Air Output: {hack.cadrDelivery}
              </div>
              <div className="text-xs text-slate-300 mt-2.5">
                <strong className="font-medium text-slate-200">Materials:</strong> {hack.materials}
              </div>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                {hack.instructions}
              </p>
            </div>

            <div className="pt-3 border-t border-white/[0.06] text-[11px] text-sky-400 font-medium flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>{hack.efficiencyBonus}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});
