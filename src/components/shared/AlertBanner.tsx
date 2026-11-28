// ============================================================
// src/components/shared/AlertBanner.tsx
// Assertive emergency smog notification banner (WCAG role="alert")
// Per ACCESSIBILITY.md §6 & ARCHITECTURE_PATTERNS.md §2.1
// ============================================================

import { memo } from 'react';
import { AlertOctagon, AlertTriangle, X } from 'lucide-react';
import type { CommunityAlert } from '@/types';

interface AlertBannerProps {
  alerts: CommunityAlert[];
  onDismiss: (id: string) => void;
}

export const AlertBanner = memo(function AlertBanner({
  alerts,
  onDismiss,
}: AlertBannerProps) {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      aria-atomic="false"
      className="fixed top-28 right-4 left-4 md:left-auto md:w-96 z-50 flex flex-col gap-2 pointer-events-none"
    >
      {alerts.slice(0, 2).map((alert) => {
        const isEmergency = alert.severity === 'emergency';
        return (
          <div
            key={alert.id}
            className={`pointer-events-auto p-4 rounded-xl bg-[#11151C] border shadow-xl transition-colors ${
              isEmergency
                ? 'border-red-500/40 border-l-2 border-l-red-500 text-slate-100'
                : 'border-amber-500/40 border-l-2 border-l-amber-500 text-slate-100'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                {isEmergency ? (
                  <AlertOctagon className="w-4 h-4 text-red-400 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                )}
                <div>
                  <span
                    className={`inline-block text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                      isEmergency
                        ? 'bg-red-500/10 text-red-300 border-red-500/25'
                        : 'bg-amber-500/10 text-amber-300 border-amber-500/25'
                    }`}
                  >
                    {alert.zone}
                  </span>
                  <h4 className="font-semibold text-sm text-white mt-1.5 leading-snug">
                    {alert.headline}
                  </h4>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onDismiss(alert.id)}
                aria-label={`Dismiss alert for ${alert.zone}`}
                className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed pl-6">
              {alert.instructions}
            </p>
          </div>
        );
      })}
    </div>
  );
});
