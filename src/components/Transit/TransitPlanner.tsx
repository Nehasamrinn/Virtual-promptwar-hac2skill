// ============================================================
// src/components/Transit/TransitPlanner.tsx
// Multi-modal route exposure calculator & Dijkstra clean-corridor pathfinder
// Per PROBLEM_ALIGNMENT.md §1.3 & CODING_CONVENTIONS.md §4
// ============================================================

import { memo } from 'react';
import { TrainFront, Trees, MapPin, ArrowRight, Scale, ChevronDown } from 'lucide-react';
import { useExposureRouting } from '@/hooks/useExposureRouting';
import { useAppContext } from '@/context/AppContext';
import { TransitComparisonTable } from './TransitComparisonTable';

export const TransitPlanner = memo(function TransitPlanner() {
  const { selectedZone } = useAppContext();
  const {
    nodes,
    originId,
    destinationId,
    setOrigin,
    setDestination,
    lowestExposureResult,
    pathNodes,
    routeDistanceKm,
    modalComparisons,
  } = useExposureRouting();

  return (
    <section aria-label="Low-Emission Commute & Transit Planner" className="flex flex-col gap-6 fade-in">
      {/* Route Pathfinder Selector */}
      <div className="bg-[#11151C] border border-white/[0.07] rounded-2xl p-5 sm:p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] flex flex-col gap-5">
        <div>
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <TrainFront className="w-4 h-4 text-emerald-400" strokeWidth={1.5} aria-hidden="true" />
            <span>Low-Exposure Commute &amp; Transit Path Optimizer</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Dijkstra-powered algorithm identifying subterranean and clean-air corridors to bypass surface smog hotspots.
          </p>
        </div>

        {/* Origin / Destination Waypoints */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="origin-select" className="text-xs font-medium text-slate-300">
              Commute Origin Waypoint:
            </label>
            <div className="relative">
              <select
                id="origin-select"
                value={originId}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full appearance-none bg-[#171C26] border border-white/[0.08] rounded-xl px-3.5 py-2.5 pr-9 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
              >
                {nodes.map((node) => (
                  <option key={node.id} value={node.id} className="bg-[#11151C]">
                    {node.name} {node.isCleanCorridor ? '(Clean Corridor)' : ''}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} aria-hidden="true" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="destination-select" className="text-xs font-medium text-slate-300">
              Destination Waypoint:
            </label>
            <div className="relative">
              <select
                id="destination-select"
                value={destinationId}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full appearance-none bg-[#171C26] border border-white/[0.08] rounded-xl px-3.5 py-2.5 pr-9 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
              >
                {nodes.map((node) => (
                  <option key={node.id} value={node.id} className="bg-[#11151C]">
                    {node.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.5} aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Lowest Exposure Path Breadcrumbs */}
        {lowestExposureResult && (
          <div className="bg-[#090B0F]/60 border border-white/[0.06] rounded-xl p-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-semibold text-emerald-400 uppercase tracking-wider">
                Optimal Clean-Air Trajectory (Exposure Cost: {lowestExposureResult.totalExposure})
              </span>
              <span className="text-xs text-slate-400">
                Distance: <strong className="font-mono tabular-nums text-white">{routeDistanceKm} km</strong>
              </span>
            </div>

            <nav aria-label="Lowest pollution route steps">
              <ol className="flex flex-wrap items-center gap-2 text-xs">
                {pathNodes.map((n, idx) => (
                  <li key={n.id} className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1.5 rounded-lg font-medium border flex items-center gap-1.5 ${
                        n.isMetro
                          ? 'bg-sky-500/10 text-sky-300 border-sky-500/25'
                          : n.isCleanCorridor
                          ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                          : 'bg-[#171C26] text-slate-200 border-white/[0.08]'
                      }`}
                    >
                      {n.isMetro ? (
                        <TrainFront className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      ) : n.isCleanCorridor ? (
                        <Trees className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      ) : (
                        <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      )}
                      <span>{n.name}</span>
                    </span>
                    {idx < pathNodes.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-slate-600 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        )}
      </div>

      {/* Multi-Modal Comparison Table */}
      <div className="bg-[#11151C] border border-white/[0.07] rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-white flex items-center gap-2">
              <Scale className="w-4 h-4 text-emerald-400" strokeWidth={1.5} aria-hidden="true" />
              <span>Multi-Modal Exposure &amp; Carbon Comparison</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Evaluated against current ambient air quality in {selectedZone.zoneName} (<span className="font-mono tabular-nums">AQI {selectedZone.aqi}</span>)
            </p>
          </div>
          <span className="text-xs text-slate-400">
            Trip Length: <strong className="font-mono tabular-nums text-slate-200">{routeDistanceKm} km</strong>
          </span>
        </div>

        <TransitComparisonTable modalComparisons={modalComparisons} />
      </div>
    </section>
  );
});
