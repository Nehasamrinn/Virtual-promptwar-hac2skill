// ============================================================
// src/components/Community/PledgeCard.tsx
// Community pledge card with participation progress bar (Warm Orange Palette)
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
      className={`p-5 rounded-xl border flex flex-col justify-between gap-4 transition-colors shadow-[0_1px_2px_rgba(191,54,12,0.04)] ${
        pledge.userPledged
          ? 'bg-[#FBE9E7]/45 border-[#F57C00] ring-1 ring-[#FFA951]/40'
          : 'bg-white border-[#FDC591]/70 hover:border-[#FFA951]'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-semibold text-slate-900 text-sm leading-snug">
            {pledge.title}
          </h4>
          {pledge.userPledged && (
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-[#FBE9E7] text-[#BF360C] border border-[#FFA951] shrink-0 font-semibold">
              {pledgedLabel}
            </span>
          )}
        </div>

        <p className="text-xs text-slate-600 mt-2 leading-relaxed">
          {pledge.impactDescription}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-xs text-slate-500">
          <span>
            Participation:{' '}
            <strong className="font-mono tabular-nums text-slate-900">{pledge.currentParticipants}</strong>{' '}
            <span className="font-mono tabular-nums">/ {pledge.targetParticipants}</span> households
          </span>
          <span className="font-mono tabular-nums font-semibold text-[#E65100]">{progress}%</span>
        </div>

        <div className="w-full h-1.5 bg-[#FBE9E7] rounded-full overflow-hidden border border-[#FDC591]/60">
          <div
            className="h-full bg-[#F57C00] transition-all duration-300"
            style={{ width: `${progress}%` }}
            role="progressbar"
            aria-valuenow={pledge.currentParticipants}
            aria-valuemin={0}
            aria-valuemax={pledge.targetParticipants}
            aria-label={`${pledge.title} progress`}
          />
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[#FBE9E7] mt-1">
          <span className="text-xs text-slate-500">
            Est. Relief:{' '}
            <strong className="font-mono tabular-nums text-slate-800">
              ~{pledge.estimatedEmissionReductionKg} kg CO₂/wk
            </strong>
          </span>

          <button
            type="button"
            onClick={() => onToggle(pledge.id)}
            aria-pressed={pledge.userPledged}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#F57C00] ${
              pledge.userPledged
                ? 'bg-[#FBE9E7] text-[#BF360C] border border-[#FDC591] hover:bg-[#FDC591]/40'
                : 'bg-[#F57C00] text-white hover:bg-[#E65100]'
            }`}
          >
            {pledge.userPledged ? 'Cancel Pledge' : pledgeNowLabel}
          </button>
        </div>
      </div>
    </div>
  );
});
