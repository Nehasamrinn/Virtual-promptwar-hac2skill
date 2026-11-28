// ============================================================
// src/components/Community/PledgeCard.tsx
// Community pledge card with participation progress bar
// ============================================================

import { memo } from 'react';
import type { CommunityPledge } from '@/types';

interface PledgeCardProps {
  pledge: CommunityPledge;
  onToggle: (id: string) => void;
  pledgedLabel: string;
  pledgeNowLabel: string;
}

export const PledgeCard = memo(function PledgeCard({
  pledge,
  onToggle,
  pledgedLabel,
  pledgeNowLabel,
}: PledgeCardProps) {
  const progress = Math.min(
    100,
    Math.round((pledge.currentParticipants / pledge.targetParticipants) * 100)
  );

  return (
    <div
      className={`p-5 rounded-xl border flex flex-col justify-between gap-4 transition-colors ${
        pledge.userPledged
          ? 'bg-[#171C26] border-emerald-500/40 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]'
          : 'bg-[#11151C] border-white/[0.07] hover:border-white/[0.13]'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-semibold text-white text-sm leading-snug">
            {pledge.title}
          </h4>
          {pledge.userPledged && (
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 shrink-0">
              {pledgedLabel}
            </span>
          )}
        </div>

        <p className="text-xs text-slate-400 mt-2 leading-relaxed">
          {pledge.impactDescription}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-xs text-slate-400">
          <span>
            Participation:{' '}
            <strong className="font-mono tabular-nums text-white">{pledge.currentParticipants}</strong>{' '}
            <span className="font-mono tabular-nums">/ {pledge.targetParticipants}</span> households
          </span>
          <span className="font-mono tabular-nums font-semibold text-emerald-400">{progress}%</span>
        </div>

        <div className="w-full h-1.5 bg-[#090B0F] rounded-full overflow-hidden border border-white/[0.05]">
          <div
            className="h-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
            role="progressbar"
            aria-valuenow={pledge.currentParticipants}
            aria-valuemin={0}
            aria-valuemax={pledge.targetParticipants}
            aria-label={`${pledge.title} progress`}
          />
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] mt-1">
          <span className="text-xs text-slate-400">
            Est. Relief:{' '}
            <strong className="font-mono tabular-nums text-slate-200">
              ~{pledge.estimatedEmissionReductionKg} kg CO₂/wk
            </strong>
          </span>

          <button
            type="button"
            onClick={() => onToggle(pledge.id)}
            aria-pressed={pledge.userPledged}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
              pledge.userPledged
                ? 'bg-[#090B0F] text-slate-300 border border-white/[0.08] hover:text-white'
                : 'bg-emerald-600 text-white hover:bg-emerald-500'
            }`}
          >
            {pledge.userPledged ? 'Cancel Pledge' : pledgeNowLabel}
          </button>
        </div>
      </div>
    </div>
  );
});
