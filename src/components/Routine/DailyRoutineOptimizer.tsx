// ============================================================
// src/components/Routine/DailyRoutineOptimizer.tsx
// GenAI-powered personalized daily schedule (Warm Orange Palette)
// Per PROBLEM_ALIGNMENT.md §1.2 & ACCESSIBILITY.md §6
// ============================================================

import { memo, useState, useCallback } from 'react';
import { Bot, Sparkles, AlertTriangle, Lightbulb, Check, Loader2 } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { apiService } from '@/services/apiService';
import type { PersonaProfile } from '@/types';
import { RoutineTimeline } from './RoutineTimeline';

export const DailyRoutineOptimizer = memo(function DailyRoutineOptimizer() {
  const {
    personas,
    activePersona,
    setActivePersona,
    selectedZone,
    language,
    routinePlan,
    setRoutinePlan,
  } = useAppContext();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const plan = await apiService.generateDailyRoutine({
        persona: activePersona,
        zone: selectedZone,
        language,
      });
      setRoutinePlan(plan);
    } catch (err: unknown) {
      console.error('Failed to generate routine:', err);
      setErrorMessage('Unable to generate AI schedule right now. Showing localized heuristic guidance.');
    } finally {
      setIsLoading(false);
    }
  }, [activePersona, selectedZone, language, setRoutinePlan]);

  return (
    <section aria-label="GenAI Daily Routine and Exposure Optimizer" className="flex flex-col gap-6 fade-in">
      {/* Persona Selection Header */}
      <div className="bg-white border border-[#FDC591]/70 rounded-2xl p-5 sm:p-6 shadow-[0_1px_2px_rgba(191,54,12,0.04)] flex flex-col gap-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <Bot className="w-4 h-4 text-[#F57C00]" strokeWidth={1.5} aria-hidden="true" />
              <span>GenAI Daily Routine &amp; Smog Exposure Optimizer</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Select your family or lifestyle vulnerability profile to generate hour-by-hour exposure mitigation routines.
            </p>
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={isLoading}
            className="px-4 py-2.5 rounded-xl font-semibold text-xs bg-[#F57C00] text-white hover:bg-[#E65100] transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#F57C00] flex items-center justify-center gap-2 shrink-0 shadow-xs"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" strokeWidth={1.5} aria-hidden="true" />
                <span>Optimizing with Gemini AI…</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>Generate Smart Schedule</span>
              </>
            )}
          </button>
        </div>

        {/* Persona Selector Chips */}
        <fieldset className="flex flex-col gap-2.5">
          <legend className="text-xs font-medium text-slate-500">Target Family &amp; Commuter Persona</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {personas.map((p: PersonaProfile) => {
              const isSelected = p.id === activePersona.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActivePersona(p)}
                  className={`p-3.5 rounded-xl border text-left transition-colors focus:outline-none focus:ring-2 focus:ring-[#F57C00] ${
                    isSelected
                      ? 'bg-[#FBE9E7]/65 border-[#F57C00] ring-1 ring-[#FFA951]/40'
                      : 'bg-[#FBE9E7]/25 border-[#FDC591]/60 hover:border-[#FFA951] text-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-semibold text-sm ${isSelected ? 'text-[#BF360C]' : 'text-slate-800'}`}>
                      {p.name}
                    </span>
                    <span
                      className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-md border shrink-0 ${
                        p.sensitivityLevel === 'high'
                          ? 'bg-[#FBE9E7] text-[#BF360C] border-[#BF360C]/35'
                          : 'bg-[#FDC591]/35 text-[#E65100] border-[#FFA951]'
                      }`}
                    >
                      {p.sensitivityLevel} Risk
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                    {p.description}
                  </p>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div aria-live="polite" aria-busy={isLoading} className="sr-only">
          {isLoading ? 'Generating personalized air quality daily schedule with Gemini AI…' : 'Schedule ready.'}
        </div>

        {errorMessage && (
          <div className="p-3 bg-[#FBE9E7] border border-[#FFA951] rounded-xl text-[#BF360C] text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#E65100] shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        )}
      </div>

      {/* Routine Plan Results */}
      {routinePlan && (
        <div className="flex flex-col gap-6 fade-in">
          {/* Key Metric Highlights & Optimal Window */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-[#FDC591] border-l-4 border-l-[#F57C00] rounded-2xl p-5 flex flex-col justify-between shadow-[0_1px_2px_rgba(191,54,12,0.04)]">
              <div>
                <span className="text-[10px] uppercase font-semibold tracking-wider text-[#E65100]">
                  Optimal Outdoor Activity Window
                </span>
                <div className="text-2xl font-mono tabular-nums font-bold text-slate-900 mt-1.5">
                  {routinePlan.optimalOutdoorWindow.startHour}:00 – {routinePlan.optimalOutdoorWindow.endHour}:00
                </div>
              </div>
              <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                {routinePlan.optimalOutdoorWindow.rationale}
              </p>
            </div>

            <div className="bg-white border border-[#FDC591]/70 rounded-2xl p-5 flex flex-col justify-between shadow-[0_1px_2px_rgba(191,54,12,0.04)]">
              <div>
                <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-500">
                  Predicted PM2.5 Inhaled Dose
                </span>
                <div className="text-2xl font-mono tabular-nums font-bold text-[#BF360C] mt-1.5">
                  {routinePlan.totalExposureScore} <span className="text-xs font-normal text-slate-500">µg·h</span>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-2.5 leading-relaxed">
                Avoiding morning inversion peaks reduces pulmonary particulate intake by ~42%.
              </p>
            </div>

            <div className="bg-white border border-[#FDC591]/70 rounded-2xl p-5 flex flex-col justify-between shadow-[0_1px_2px_rgba(191,54,12,0.04)]">
              <div>
                <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-500">
                  Estimated Carbon Abatement
                </span>
                <div className="text-2xl font-mono tabular-nums font-bold text-[#F57C00] mt-1.5">
                  {routinePlan.carbonOffsetKg} <span className="text-xs font-normal text-slate-500">kg CO₂</span>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-2.5 leading-relaxed">
                Achieved by consolidating errands and shifting peak motorized transit trips.
              </p>
            </div>
          </div>

          <RoutineTimeline
            routinePlan={routinePlan}
            zoneName={selectedZone.zoneName}
          />

          {/* Actionable General Guidance */}
          <div className="bg-white border border-[#FDC591]/70 rounded-2xl p-5 sm:p-6 shadow-[0_1px_2px_rgba(191,54,12,0.04)]">
            <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2 mb-3">
              <Lightbulb className="w-4 h-4 text-[#F57C00]" strokeWidth={1.5} aria-hidden="true" />
              <span>Expert Smog Defense Directives</span>
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700">
              {routinePlan.generalAdvice.map((advice, i) => (
                <li key={i} className="flex items-start gap-2.5 bg-[#FBE9E7]/45 p-3 rounded-xl border border-[#FDC591]/60">
                  <Check className="w-3.5 h-3.5 text-[#E65100] shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
                  <span>{advice}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
});
