// ============================================================
// src/components/Community/PledgeCard.tsx
// Community pledge card with participation progress bar (Light Mode)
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
      className={`p-5 rounded-xl border flex flex-col justify-between gap-4 transition-colors shadow-[0_1px_2px_rgba(15,23,42,0.03)] ${
        pledge.userPledged
          ? 'bg-emerald-50/30 border-emerald-400/70 ring-1 ring-emerald-500/15'
          : 'bg-white border-slate-200 hover:border-slate-300'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-semibold text-slate-900 text-sm leading-snug">
            {pledge.title}
          </h4>
          {pledge.userPledged && (
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0 font-semibold">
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
          <span className="font-mono tabular-nums font-semibold text-emerald-700">{progress}%</span>
        </div>

        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/80">
          <div
            className="h-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
            role="progressbar"
            aria-valuenow={pledge.currentParticipants}
            aria-valuemin={0}
            aria-valuemax={pledge.targetParticipants}
            aria-label={`${pledge.title} progress`}
          />
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-1">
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
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-600 ${
              pledge.userPledged
                ? 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200/70'
                : 'bg-emerald-600 text-white hover:bg-emerald-700'
            }`}
          >
            {pledge.userPledged ? 'Cancel Pledge' : pledgeNowLabel}
          </button>
        </div>
      </div>
    </div>
  );
});
