// ============================================================
// src/components/Routine/RoutineTimeline.tsx
// Hour-by-hour exposure schedule timeline list
// ============================================================

import { memo } from 'react';
import { CalendarClock } from 'lucide-react';
import type { DailyRoutinePlan } from '@/types';

interface RoutineTimelineProps {
  routinePlan: DailyRoutinePlan;
  zoneName: string;
}

export const RoutineTimeline = memo(function RoutineTimeline({
  routinePlan,
  zoneName,
}: RoutineTimelineProps) {
  return (
    <div className="bg-[#11151C] border border-white/[0.07] rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
      <div>
        <h3 className="text-base font-semibold text-white flex items-center gap-2">
          <CalendarClock className="w-4 h-4 text-emerald-400" strokeWidth={1.5} aria-hidden="true" />
          <span>Hour-by-Hour Exposure &amp; Routine Timeline</span>
        </h3>
        <p className="text-xs text-slate-400 mt-0.5">
          Tailored for {routinePlan.persona} in {zoneName}
        </p>
      </div>

      <div className="divide-y divide-white/[0.06] border border-white/[0.06] rounded-xl bg-[#090B0F]/40">
        {routinePlan.hourlySchedule.map((slot) => {
          const isOutdoor = slot.recommendation === 'safe-outdoor';
          const isIndoorOnly = slot.recommendation === 'indoor-only';

          return (
            <div
              key={slot.hour}
              className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-[160px]">
                <span className="text-sm font-mono tabular-nums font-semibold text-white">
                  {slot.timeLabel}
                </span>
                <span
                  className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-md border ${
                    isIndoorOnly
                      ? 'bg-red-500/10 text-red-300 border-red-500/25'
                      : isOutdoor
                      ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                      : 'bg-amber-500/10 text-amber-300 border-amber-500/25'
                  }`}
                >
                  {slot.recommendation.replace('-', ' ')}
                </span>
              </div>

              <div className="flex-1">
                <h4 className="font-medium text-white text-sm">{slot.activity}</h4>
                <p className="text-xs text-slate-400 mt-0.5">{slot.healthImpactNotes}</p>
              </div>

              <div className="flex items-center gap-5 text-xs min-w-[170px] justify-end">
                <div className="text-right">
                  <div className="text-slate-500 text-[10px] uppercase tracking-wider">Pred. AQI</div>
                  <div className="font-mono tabular-nums font-semibold text-white">{slot.predictedAQI}</div>
                </div>
                <div className="text-right">
                  <div className="text-slate-500 text-[10px] uppercase tracking-wider">Inversion</div>
                  <div
                    className={`font-mono font-semibold capitalize ${
                      slot.inversionLikelihood === 'high' ? 'text-red-400' : 'text-emerald-400'
                    }`}
                  >
                    {slot.inversionLikelihood}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});
