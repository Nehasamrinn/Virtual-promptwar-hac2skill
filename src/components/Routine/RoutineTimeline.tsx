// ============================================================
// src/components/Routine/RoutineTimeline.tsx
// Hour-by-hour exposure schedule timeline list (Warm Orange Palette)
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
    <div className="bg-white border border-[#FDC591]/70 rounded-2xl p-5 sm:p-6 flex flex-col gap-4 shadow-[0_1px_2px_rgba(191,54,12,0.04)]">
      <div>
        <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
          <CalendarClock className="w-4 h-4 text-[#F57C00]" strokeWidth={1.5} aria-hidden="true" />
          <span>Hour-by-Hour Exposure &amp; Routine Timeline</span>
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Tailored for {routinePlan.persona} in {zoneName}
        </p>
      </div>

      <div className="divide-y divide-[#FDC591]/40 border border-[#FDC591]/60 rounded-xl bg-[#FBE9E7]/20">
        {routinePlan.hourlySchedule.map((slot) => {
          const isOutdoor = slot.recommendation === 'safe-outdoor';
          const isIndoorOnly = slot.recommendation === 'indoor-only';

          return (
            <div
              key={slot.hour}
              className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#FBE9E7]/45 transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-[160px]">
                <span className="text-sm font-mono tabular-nums font-semibold text-slate-900">
                  {slot.timeLabel}
                </span>
                <span
                  className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-md border ${
                    isIndoorOnly
                      ? 'bg-[#FBE9E7] text-[#BF360C] border-[#BF360C]/35'
                      : isOutdoor
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-[#FDC591]/35 text-[#E65100] border-[#FFA951]'
                  }`}
                >
                  {slot.recommendation.replace('-', ' ')}
                </span>
              </div>

              <div className="flex-1">
                <h4 className="font-semibold text-slate-900 text-sm">{slot.activity}</h4>
                <p className="text-xs text-slate-600 mt-0.5">{slot.healthImpactNotes}</p>
              </div>

              <div className="flex items-center gap-5 text-xs min-w-[170px] justify-end">
                <div className="text-right">
                  <div className="text-slate-400 text-[10px] uppercase tracking-wider">Pred. AQI</div>
                  <div className="font-mono tabular-nums font-semibold text-slate-900">{slot.predictedAQI}</div>
                </div>
                <div className="text-right">
                  <div className="text-slate-400 text-[10px] uppercase tracking-wider">Inversion</div>
                  <div
                    className={`font-mono font-semibold capitalize ${
                      slot.inversionLikelihood === 'high' ? 'text-[#BF360C]' : 'text-[#E65100]'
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
