// ============================================================
// src/components/IAQ/IAQCenter.tsx
// Indoor Air Quality (IAQ), Room CADR Calculator, and Low-Cost DIY Hack Center
// Per PROBLEM_ALIGNMENT.md §1.4 & EFFICIENCY.md §2
// ============================================================

import { memo, useState, useMemo, useCallback } from 'react';
import { Wind, CheckCircle2, AlertTriangle, Wrench } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import {
  calculateRoomVolume,
  calculateRequiredCADR,
  estimatePurificationTime,
} from '@/lib/aqiCompute';
import { WindowSchedule } from './WindowSchedule';
import { DIYHackGrid } from './DIYHackGrid';

export const IAQCenter = memo(function IAQCenter() {
  const { rooms, updateRoom, selectedZone } = useAppContext();
  const [selectedRoomId, setSelectedRoomId] = useState<string>(rooms[0].roomId);

  const activeRoom = useMemo(() => {
    return rooms.find((r) => r.roomId === selectedRoomId) || rooms[0];
  }, [rooms, selectedRoomId]);

  const roomVolumeM3 = useMemo(() => {
    return calculateRoomVolume(activeRoom.areaSqMeters, activeRoom.ceilingHeightMeters);
  }, [activeRoom.areaSqMeters, activeRoom.ceilingHeightMeters]);

  const requiredCadrM3H = useMemo(() => {
    return calculateRequiredCADR(roomVolumeM3, 4);
  }, [roomVolumeM3]);

  const effectiveAch = useMemo(() => {
    if (activeRoom.purifierCadrM3H <= 0) return 0.3;
    return Math.round((activeRoom.purifierCadrM3H / roomVolumeM3) * 10) / 10;
  }, [activeRoom.purifierCadrM3H, roomVolumeM3]);

  const purificationTimeMins = useMemo(() => {
    if (activeRoom.purifierCadrM3H <= 0) return 999;
    return estimatePurificationTime(roomVolumeM3, activeRoom.purifierCadrM3H, 0.8);
  }, [roomVolumeM3, activeRoom.purifierCadrM3H]);

  const cadrDeficit = useMemo(() => {
    return Math.max(0, requiredCadrM3H - activeRoom.purifierCadrM3H);
  }, [requiredCadrM3H, activeRoom.purifierCadrM3H]);

  const handleAreaChange = useCallback(
    (area: number) => {
      updateRoom(activeRoom.roomId, { areaSqMeters: Math.max(4, area) });
    },
    [activeRoom.roomId, updateRoom]
  );

  const handleCadrChange = useCallback(
    (cadr: number) => {
      updateRoom(activeRoom.roomId, {
        purifierCadrM3H: Math.max(0, cadr),
        hasAirPurifier: cadr > 0,
      });
    },
    [activeRoom.roomId, updateRoom]
  );

  return (
    <section aria-label="Indoor Air Quality and Low-Cost Hack Center" className="flex flex-col gap-6 fade-in">
      {/* CADR Calculator & Room Profile */}
      <div className="bg-[#11151C] border border-white/[0.07] rounded-2xl p-5 sm:p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] flex flex-col gap-5">
        <div>
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <Wind className="w-4 h-4 text-emerald-400" strokeWidth={1.5} aria-hidden="true" />
            <span>Room CADR &amp; Indoor Air Quality (IAQ) Calculator</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Calculate Clean Air Delivery Rate (CADR) requirements, air changes per hour (ACH), and purification duration.
          </p>
        </div>

        {/* Room Tab Selection */}
        <div className="flex flex-wrap gap-2">
          {rooms.map((room) => {
            const isSelected = room.roomId === selectedRoomId;
            return (
              <button
                key={room.roomId}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedRoomId(room.roomId)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  isSelected
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                    : 'bg-[#171C26] text-slate-300 border-white/[0.07] hover:border-white/[0.15] hover:text-white'
                }`}
              >
                {room.roomName}
              </button>
            );
          })}
        </div>

        {/* Room Parameters & Live Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 bg-[#090B0F]/60 border border-white/[0.06] rounded-xl p-4 flex flex-col gap-4">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-300">
                <label htmlFor="room-area-range">Floor Area:</label>
                <span className="font-mono tabular-nums text-emerald-400 font-semibold">{activeRoom.areaSqMeters} m²</span>
              </div>
              <input
                id="room-area-range"
                type="range"
                min="6"
                max="80"
                step="1"
                value={activeRoom.areaSqMeters}
                onChange={(e) => handleAreaChange(parseFloat(e.target.value))}
                className="w-full mt-2 accent-emerald-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-300">
                <label htmlFor="room-cadr-range">Purifier Clean Air Delivery Rate (CADR):</label>
                <span className="font-mono tabular-nums text-emerald-400 font-semibold">{activeRoom.purifierCadrM3H} m³/h</span>
              </div>
              <input
                id="room-cadr-range"
                type="range"
                min="0"
                max="600"
                step="20"
                value={activeRoom.purifierCadrM3H}
                onChange={(e) => handleCadrChange(parseFloat(e.target.value))}
                className="w-full mt-2 accent-emerald-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Diagnostic Metrics Display */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 bg-[#171C26]/70 border border-white/[0.07] rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
            <div className="p-4 flex flex-col justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Target CADR (4 ACH)
              </span>
              <div className="text-2xl font-mono tabular-nums font-bold text-white mt-2">
                {requiredCadrM3H} <span className="text-xs font-normal text-slate-400">m³/h</span>
              </div>
              <p className="text-[11px] font-mono tabular-nums text-slate-400 mt-2">
                Vol: {roomVolumeM3} m³ ({activeRoom.ceilingHeightMeters}m)
              </p>
            </div>

            <div className="p-4 flex flex-col justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Effective Air Changes
              </span>
              <div className="text-2xl font-mono tabular-nums font-bold text-emerald-400 mt-2">
                {effectiveAch} <span className="text-xs font-normal text-slate-400">ACH</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-2 flex items-center gap-1.5">
                {effectiveAch >= 4 ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>Meets 4 ACH target</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>Sub-optimal rate</span>
                  </>
                )}
              </p>
            </div>

            <div className="p-4 flex flex-col justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                80% Clean Time
              </span>
              <div className="text-2xl font-mono tabular-nums font-bold text-sky-400 mt-2">
                {purificationTimeMins > 120 ? 'None' : `${purificationTimeMins}m`}
              </div>
              <p className="text-[11px] text-slate-400 mt-2">
                Time to filter airborne particles.
              </p>
            </div>
          </div>
        </div>

        {cadrDeficit > 0 && (
          <div className="bg-amber-500/10 border border-amber-500/25 rounded-xl p-3.5 flex items-center gap-3 text-xs text-amber-200">
            <Wrench className="w-4 h-4 text-amber-400 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <strong className="font-semibold text-amber-300">CADR Deficit Detected:</strong> Your current setup is short by{' '}
              <strong className="font-mono tabular-nums text-white">{cadrDeficit} m³/h</strong>.
              Build a low-cost DIY Corsi-Rosenthal Box to achieve full 4 ACH protection.
            </div>
          </div>
        )}
      </div>

      <WindowSchedule currentAqi={selectedZone.aqi} />
      <DIYHackGrid />
    </section>
  );
});
