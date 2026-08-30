'use client';

import React, { useState } from 'react';
import { useSimulation } from '../../context/SimulationContext';
import { ZoneType } from '../../types/factory';

const ZONES: { id: ZoneType; title: string; color: string; desc: string }[] = [
  {
    id: 'Zone A - Stamping & Underbody',
    title: 'Zone A: Stamping & Underbody',
    color: 'border-l-blue-500',
    desc: 'Sheet uncoiling, progressive blanking presses, floor pan robotic welding cluster.',
  },
  {
    id: 'Zone B - Body & Closures',
    title: 'Zone B: Body & Closures (Active Focus)',
    color: 'border-l-status-predicted',
    desc: 'A/B-Pillar fastening, robotic door hanging, tailgate fitment, torque staging.',
  },
  {
    id: 'Zone C - Paint & Sealing',
    title: 'Zone C: Paint & Sealing',
    color: 'border-l-indigo-500',
    desc: 'Underbody acoustic sealant, automated 3D optical body gap & flushness scanning.',
  },
  {
    id: 'Zone D - Final Trim & Quality',
    title: 'Zone D: Final Trim & Quality Gate',
    color: 'border-l-emerald-500',
    desc: 'Door latch closing effort testing, ADAS radar aiming, 4-wheel chassis dynamometer roll-off.',
  },
];

export default function LineTwinPage() {
  const { state, setSelectedStationId, setIsDrawerOpen } = useSimulation();
  const [selectedZone, setSelectedZone] = useState<string>('ALL');

  const handleStationSelect = (stationId: string) => {
    setSelectedStationId(stationId);
    setIsDrawerOpen(true);
  };

  const filteredStations = (zone: ZoneType) => {
    return state.stations.filter((s) => s.zone === zone);
  };

  return (
    <div className="max-w-[1600px] mx-auto pb-12 w-full">
      {/* Page Header */}
      <div className="mb-4 sm:mb-stack-lg flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-label-caps text-xs text-secondary font-bold uppercase tracking-wider">
              Virtual Factory Topology
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-status-normal/10 text-status-normal border border-status-normal/30">
              40 Stations Active
            </span>
          </div>
          <h1 className="font-headline-sm sm:font-headline-lg text-headline-sm sm:text-headline-lg text-primary tracking-tight">
            Line Twin — Digital Factory
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            High-fidelity digital twin monitoring telemetry, buffer saturation, and risk propagation across all assembly
            cells.
          </p>
        </div>

        {/* Zone Filters */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 bg-surface-container-lowest p-1 rounded-lg border border-outline-variant/60">
          <button
            onClick={() => setSelectedZone('ALL')}
            className={`px-2.5 sm:px-3 py-1 min-h-[36px] rounded text-xs font-semibold transition-colors ${
              selectedZone === 'ALL' ? 'bg-primary text-white' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            All Zones
          </button>
          {['Zone A', 'Zone B', 'Zone C', 'Zone D'].map((z) => (
            <button
              key={z}
              onClick={() => setSelectedZone(z)}
              className={`px-2.5 sm:px-3 py-1 min-h-[36px] rounded text-xs font-semibold transition-colors ${
                selectedZone === z ? 'bg-primary text-white' : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {z}
            </button>
          ))}
        </div>
      </div>

      {/* Assembly Zones */}
      <div className="space-y-4 sm:space-y-8">
        {ZONES.filter((z) => selectedZone === 'ALL' || z.id.startsWith(selectedZone)).map((zone) => {
          const stationsInZone = filteredStations(zone.id);

          return (
            <div
              key={zone.id}
              className={`bg-surface-container-lowest border-t border-r border-b border-l-4 ${zone.color} border-surface-variant rounded-r-xl p-3 sm:p-5 shadow-sm`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-3 sm:mb-4 border-b border-outline-variant/40 gap-2">
                <div>
                  <h3 className="font-headline-sm text-headline-sm font-bold text-primary">{zone.title}</h3>
                  <p className="text-xs text-on-surface-variant">{zone.desc}</p>
                </div>
                <div className="flex items-center gap-3 text-xs font-data-mono text-on-surface-variant">
                  <span>Stations: {stationsInZone.length}</span>
                  <span>•</span>
                  <span>Target: 58.0s</span>
                </div>
              </div>

              {/* Station Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {stationsInZone.map((station) => {
                  const isS18 = station.id === 'S18';
                  const isCritical = station.status === 'CRITICAL';
                  const isPredicted = station.status === 'PREDICTED';
                  const isWatch = station.status === 'WATCH';

                  return (
                    <div
                      key={station.id}
                      onClick={() => handleStationSelect(station.id)}
                      className={`relative bg-surface rounded-lg p-3 sm:p-4 border transition-all duration-200 cursor-pointer hover:shadow-md ${
                        isCritical
                          ? 'border-2 border-status-critical shadow-sm bg-red-50/20'
                          : isPredicted
                          ? 'border-2 border-status-predicted shadow-sm bg-orange-50/20'
                          : isWatch
                          ? 'border border-status-watch/60 bg-amber-50/10'
                          : 'border-outline-variant/60 hover:border-primary'
                      }`}
                    >
                      {/* Top Row: Station Code & Status */}
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`font-data-mono text-xs font-bold px-2 py-0.5 rounded ${
                              isCritical
                                ? 'bg-status-critical text-white'
                                : isPredicted
                                ? 'bg-status-predicted text-white'
                                : isWatch
                                ? 'bg-status-watch text-white'
                                : 'bg-surface-container text-primary'
                            }`}
                          >
                            {station.id}
                          </span>
                          <span className="font-bold text-xs text-primary truncate max-w-[130px]">
                            {station.name}
                          </span>
                        </div>

                        {/* Status tag */}
                        <span
                          className={`text-[10px] font-bold uppercase px-1.5 py-0.2 rounded ${
                            isCritical
                              ? 'bg-red-100 text-status-critical'
                              : isPredicted
                              ? 'bg-orange-100 text-status-predicted'
                              : isWatch
                              ? 'bg-amber-100 text-status-watch'
                              : 'text-status-normal'
                          }`}
                        >
                          {station.status}
                        </span>
                      </div>

                      {/* Metrics: Cycle Time & Buffer */}
                      <div className="space-y-2 mt-3">
                        <div className="flex justify-between items-baseline">
                          <span className="text-[11px] text-on-surface-variant">Cycle Time:</span>
                          <div className="flex items-baseline gap-1">
                            <span
                              className={`font-data-mono font-bold text-sm ${
                                station.currentCycleTime > station.cycleTimeLimit
                                  ? 'text-status-critical'
                                  : station.currentCycleTime > station.targetCycleTime
                                  ? 'text-status-watch'
                                  : 'text-primary'
                              }`}
                            >
                              {station.currentCycleTime.toFixed(1)}s
                            </span>
                            <span className="text-[10px] text-on-surface-variant">/ {station.targetCycleTime.toFixed(0)}s</span>
                          </div>
                        </div>

                        {/* Buffer capacity meter */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[10px] font-data-mono text-on-surface-variant">
                            <span>Buffer Saturation</span>
                            <span
                              className={station.bufferCapacityPercent > 80 ? 'text-status-critical font-bold' : ''}
                            >
                              {station.bufferCapacityPercent}%
                            </span>
                          </div>
                          <div className="w-full bg-surface-container-high rounded-full h-1.5">
                            <div
                              className={`h-1.5 rounded-full ${
                                station.bufferCapacityPercent > 85
                                  ? 'bg-status-critical'
                                  : station.bufferCapacityPercent > 65
                                  ? 'bg-status-predicted'
                                  : 'bg-secondary'
                              }`}
                              style={{ width: `${Math.min(100, station.bufferCapacityPercent)}%` }}
                            ></div>
                          </div>
                        </div>

                        {/* Bottom line: Risk & Sensor Tag */}
                        <div className="flex justify-between items-center pt-2 border-t border-outline-variant/40 text-[10px] font-data-mono">
                          <span
                            className={`font-bold ${
                              station.riskScore > 70
                                ? 'text-status-critical'
                                : station.riskScore > 40
                                ? 'text-status-predicted'
                                : 'text-on-surface-variant'
                            }`}
                          >
                            Risk: {station.riskScore}%
                          </span>

                          {station.sensorStatus === 'ESTIMATED' ? (
                            <span className="text-status-inferred font-bold flex items-center gap-0.5">
                              <span>✦ Inferred (78%)</span>
                            </span>
                          ) : (
                            <span className="text-on-surface-variant flex items-center gap-0.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-status-normal"></span>
                              <span>Sensors OK</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {/* S18 Highlight badge */}
                      {isS18 && (
                        <div className="absolute -top-2.5 -right-2 bg-status-critical text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-md animate-bounce">
                          FOCUS CELL
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
