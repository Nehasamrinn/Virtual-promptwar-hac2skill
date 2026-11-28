// ============================================================
// src/components/Community/CommunityHub.tsx
// Neighborhood collective pledges, live emission offsets, and multilingual advisories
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
      <div className="bg-[#11151C] border border-white/[0.07] rounded-2xl p-5 sm:p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-[11px] uppercase font-semibold tracking-wider text-emerald-400">
            Collective Neighborhood Resilience Impact
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
            Community Smog Abatement Dashboard
          </h2>
          <p className="text-xs text-slate-400 mt-1.5 max-w-xl leading-relaxed">
            When neighbors coordinate emission curbs—eliminating backyard burning, coordinating carpools, and wet-sweeping streets—local PM2.5 levels decrease by up to 28%.
          </p>
        </div>

        <div className="grid grid-cols-2 bg-[#171C26]/70 border border-white/[0.07] rounded-xl divide-x divide-white/[0.08] shrink-0">
          <div className="p-4 text-center min-w-[135px]">
            <span className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider">CO₂ Prevented</span>
            <div className="text-2xl font-mono tabular-nums font-bold text-emerald-400 mt-1">
              {collectiveMetrics.totalCo2Kg} <span className="text-xs font-normal text-slate-400">kg</span>
            </div>
          </div>

          <div className="p-4 text-center min-w-[135px]">
            <span className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider">PM2.5 Averted</span>
            <div className="text-2xl font-mono tabular-nums font-bold text-sky-400 mt-1">
              {collectiveMetrics.totalPm25Grams} <span className="text-xs font-normal text-slate-400">g</span>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Smog Hazard Advisories & AI Generator */}
      <div className="bg-[#11151C] border border-white/[0.07] rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-white flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-emerald-400" strokeWidth={1.5} aria-hidden="true" />
              <span>Multilingual Emergency Smog Advisories</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Live automated broadcast generation for neighborhood associations and school boards.
            </p>
          </div>

          <button
            type="button"
            onClick={handleGenerateAdvisory}
            disabled={isGenerating}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-500 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50 inline-flex items-center gap-2 shrink-0"
          >
            {isGenerating && <Loader2 className="w-3.5 h-3.5 animate-spin" strokeWidth={1.5} aria-hidden="true" />}
            <span>{isGenerating ? 'Synthesizing Broadcast…' : 'Generate Localized Advisory'}</span>
          </button>
        </div>

        {aiAdvisory && (
          <div
            role="region"
            aria-label="Generated community advisory"
            className={`p-4 bg-[#090B0F]/60 border border-white/[0.08] rounded-xl text-slate-200 text-sm leading-relaxed ${
              language === 'ar' ? 'font-arabic text-right' : ''
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-emerald-400 mb-2">
              <Radio className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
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
                className={`p-4 rounded-xl border border-l-2 bg-[#090B0F]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isEmergency
                    ? 'border-white/[0.07] border-l-red-500 text-slate-200'
                    : 'border-white/[0.07] border-l-amber-500 text-slate-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  {isEmergency ? (
                    <AlertOctagon className="w-4 h-4 text-red-400 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#171C26] border border-white/[0.08] text-slate-300">
                        {alert.zone}
                      </span>
                      <h4 className="font-semibold text-sm text-white">{alert.headline}</h4>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{alert.instructions}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => dismissAlert(alert.id)}
                  className="text-xs px-3 py-1.5 rounded-lg bg-[#171C26] border border-white/[0.08] hover:border-white/[0.16] text-slate-300 self-end sm:self-center focus:outline-none focus:ring-2 focus:ring-emerald-500 shrink-0"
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
          <h3 className="text-base font-semibold text-white flex items-center gap-2">
            <Users className="w-4 h-4 text-emerald-400" strokeWidth={1.5} aria-hidden="true" />
            <span>Neighborhood Emission Reduction Pledges</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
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
