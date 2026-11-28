// ============================================================
// src/components/shared/AlertBanner.tsx
// Assertive emergency smog notification banner (Warm Orange Palette)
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
            className={`pointer-events-auto p-4 rounded-xl bg-white border shadow-lg transition-colors ${
              isEmergency
                ? 'border-[#BF360C]/40 border-l-4 border-l-[#BF360C] text-slate-900'
                : 'border-[#FFA951] border-l-4 border-l-[#F57C00] text-slate-900'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                {isEmergency ? (
                  <AlertOctagon className="w-4 h-4 text-[#BF360C] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-[#F57C00] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                )}
                <div>
                  <span
                    className={`inline-block text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                      isEmergency
                        ? 'bg-[#FBE9E7] text-[#BF360C] border-[#FFA951]'
                        : 'bg-[#FBE9E7] text-[#E65100] border-[#FDC591]'
                    }`}
                  >
                    {alert.zone}
                  </span>
                  <h4 className="font-semibold text-sm text-slate-900 mt-1.5 leading-snug">
                    {alert.headline}
                  </h4>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onDismiss(alert.id)}
                aria-label={`Dismiss alert for ${alert.zone}`}
                className="text-slate-400 hover:text-[#BF360C] p-1 rounded-md hover:bg-[#FBE9E7] focus:outline-none focus:ring-2 focus:ring-[#F57C00]"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed pl-6">
              {alert.instructions}
            </p>
          </div>
        );
      })}
    </div>
  );
});
