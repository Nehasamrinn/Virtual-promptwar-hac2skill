// ============================================================
// src/components/Community/CommunityHub.tsx
// Neighborhood collective pledges, offsets, and advisories (Warm Orange Palette)
// Per PROBLEM_ALIGNMENT.md §1.5 & ACCESSIBILITY.md §7
// ============================================================

import { memo, useState, useMemo, useCallback } from 'react';
import { Megaphone, Radio, AlertOctagon, AlertTriangle, Users, Loader2 } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { calculateCommunityOffset } from '@/lib/aqiCompute';
import { apiService } from '@/services/apiService';
import { TRANSLATIONS } from '@/lib/constants';
import { PledgeCard } from './PledgeCard';

export const CommunityHub = memo(function CommunityHub() {
  const {
    pledges,
    togglePledge,
    alerts,
    dismissAlert,
    selectedZone,
    language,
  } = useAppContext();

  const [aiAdvisory, setAiAdvisory] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const collectiveMetrics = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of pledges) {
      counts[p.category] = p.currentParticipants;
    }
    return calculateCommunityOffset(counts);
  }, [pledges]);

  const handleGenerateAdvisory = useCallback(async () => {
    setIsGenerating(true);
    try {
      const advisory = await apiService.generateEmergencyAdvisory(selectedZone, language);
      setAiAdvisory(advisory);
    } catch {
      setAiAdvisory(
        `URGENT NOTICE for ${selectedZone.zoneName}: AQI is ${selectedZone.aqi}. Please activate indoor filtration, seal doors, and assist vulnerable neighbors.`
      );
    } finally {
      setIsGenerating(false);
    }
  }, [selectedZone, language]);

  return (
    <section aria-label="Community Action and Collective Impact Hub" className="flex flex-col gap-6 fade-in">
      {/* Top Collective Impact KPI Banner */}
      <div className="bg-white border border-[#FDC591]/70 rounded-2xl p-5 sm:p-6 shadow-[0_1px_2px_rgba(191,54,12,0.04)] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-[11px] uppercase font-semibold tracking-wider text-[#E65100]">
            Collective Neighborhood Resilience Impact
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            Community Smog Abatement Dashboard
          </h2>
          <p className="text-xs text-slate-500 mt-1.5 max-w-xl leading-relaxed">
            When neighbors coordinate emission curbs—eliminating backyard burning, coordinating carpools, and wet-sweeping streets—local PM2.5 levels decrease by up to 28%.
          </p>
        </div>

        <div className="grid grid-cols-2 bg-[#FBE9E7]/45 border border-[#FDC591]/70 rounded-xl divide-x divide-[#FDC591]/60 shrink-0">
          <div className="p-4 text-center min-w-[135px]">
            <span className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider">CO₂ Prevented</span>
            <div className="text-2xl font-mono tabular-nums font-bold text-[#E65100] mt-1">
              {collectiveMetrics.totalCo2Kg} <span className="text-xs font-normal text-slate-500">kg</span>
            </div>
          </div>

          <div className="p-4 text-center min-w-[135px]">
            <span className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider">PM2.5 Averted</span>
            <div className="text-2xl font-mono tabular-nums font-bold text-[#BF360C] mt-1">
              {collectiveMetrics.totalPm25Grams} <span className="text-xs font-normal text-slate-500">g</span>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Smog Hazard Advisories & AI Generator */}
      <div className="bg-white border border-[#FDC591]/70 rounded-2xl p-5 sm:p-6 flex flex-col gap-4 shadow-[0_1px_2px_rgba(191,54,12,0.04)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-[#F57C00]" strokeWidth={1.5} aria-hidden="true" />
              <span>Multilingual Emergency Smog Advisories</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Live automated broadcast generation for neighborhood associations and school boards.
            </p>
          </div>

          <button
            type="button"
            onClick={handleGenerateAdvisory}
            disabled={isGenerating}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#F57C00] text-white hover:bg-[#E65100] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F57C00] disabled:opacity-50 inline-flex items-center gap-2 shrink-0"
          >
            {isGenerating && <Loader2 className="w-3.5 h-3.5 animate-spin" strokeWidth={1.5} aria-hidden="true" />}
            <span>{isGenerating ? 'Synthesizing Broadcast…' : 'Generate Localized Advisory'}</span>
          </button>
        </div>

        {aiAdvisory && (
          <div
            role="region"
            aria-label="Generated community advisory"
            className={`p-4 bg-[#FBE9E7]/65 border border-[#FFA951] rounded-xl text-slate-800 text-sm leading-relaxed ${
              language === 'ar' ? 'font-arabic text-right' : ''
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#BF360C] mb-2">
              <Radio className="w-3.5 h-3.5 text-[#F57C00]" strokeWidth={1.5} aria-hidden="true" />
              <span>Official Air Resilience Broadcast ({language.toUpperCase()}):</span>
            </div>
            <p>{aiAdvisory}</p>
          </div>
        )}

        {/* Community AQI Alert Banners */}
        <div className="flex flex-col gap-2.5">
          {alerts.map((alert) => {
            const isEmergency = alert.severity === 'emergency';
            return (
              <div
                key={alert.id}
                role="alert"
                aria-live="assertive"
                className={`p-4 rounded-xl border border-l-4 bg-[#FBE9E7]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isEmergency
                    ? 'border-[#FDC591] border-l-[#BF360C] text-slate-800'
                    : 'border-[#FDC591] border-l-[#F57C00] text-slate-800'
                }`}
              >
                <div className="flex items-start gap-3">
                  {isEmergency ? (
                    <AlertOctagon className="w-4 h-4 text-[#BF360C] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-[#F57C00] shrink-0 mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-white border border-[#FDC591] text-[#BF360C] font-semibold">
                        {alert.zone}
                      </span>
                      <h4 className="font-semibold text-sm text-slate-900">{alert.headline}</h4>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{alert.instructions}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => dismissAlert(alert.id)}
                  className="text-xs px-3 py-1.5 rounded-lg bg-white border border-[#FDC591] hover:border-[#FFA951] text-[#BF360C] font-medium self-end sm:self-center focus:outline-none focus:ring-2 focus:ring-[#F57C00] shrink-0"
                >
                  Acknowledge
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Community Action Pledges Grid */}
      <div className="flex flex-col gap-4">
        <div>
          <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <Users className="w-4 h-4 text-[#F57C00]" strokeWidth={1.5} aria-hidden="true" />
            <span>Neighborhood Emission Reduction Pledges</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Join collective community pacts to eliminate localized winter pollution hotspots.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pledges.map((pledge) => (
            <PledgeCard
              key={pledge.id}
              pledge={pledge}
              onToggle={togglePledge}
              pledgedLabel={t.pledged || 'Pledged Active'}
              pledgeNowLabel={t.pledgeNow || 'Take the Pledge'}
            />
          ))}
        </div>
      </div>
    </section>
  );
});
