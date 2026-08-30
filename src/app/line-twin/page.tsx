'use client';

import React, { useState } from 'react';
import { useSimulation } from '../../context/SimulationContext';
import { Station, ZoneType } from '../../types/factory';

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
    <div className="max-w-[1600px] mx-auto pb-12">
      {/* Page Header */}
      <div className="mb-stack-lg flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-label-caps text-xs text-secondary font-bold uppercase tracking-wider">
              Virtual Factory Topology
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-status-normal/10 text-status-normal border border-status-normal/30">
              40 Stations Active
            </span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">Line Twin — Digital Factory</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            High-fidelity digital twin monitoring telemetry, buffer saturation, and risk propagation across all assembly
            cells.
          </p>
        </div>

        {/* Zone Filters */}
        <div className="flex gap-2 bg-surface-container-lowest p-1 rounded-lg border border-outline-variant/60">
          <button
            onClick={() => setSelectedZone('ALL')}
            className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
              selectedZone === 'ALL' ? 'bg-primary text-white' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            All Zones
          </button>
          {['Zone A', 'Zone B', 'Zone C', 'Zone D'].map((z) => (
            <button
              key={z}
              onClick={() => setSelectedZone(z)}
              className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                selectedZone === z ? 'bg-primary text-white' : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {z}
            </button>
          ))}
        </div>
      </div>

      {/* Assembly Zones */}
      <div className="space-y-8">
        {ZONES.filter((z) => selectedZone === 'ALL' || z.id.startsWith(selectedZone)).map((zone) => {
          const stationsInZone = filteredStations(zone.id);

          return (
            <div
              key={zone.id}
              className={`bg-surface-container-lowest border-t border-r border-b border-l-4 ${zone.color} border-surface-variant rounded-r-xl p-5 shadow-sm`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-4 border-b border-outline-variant/40 gap-2">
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stationsInZone.map((station) => {
                  const isS18 = station.id === 'S18';
                  const isCritical = station.status === 'CRITICAL';
                  const isPredicted = station.status === 'PREDICTED';
                  const isWatch = station.status === 'WATCH';

                  return (
                    <div
                      key={station.id}
                      onClick={() => handleStationSelect(station.id)}
                      className={`relative bg-surface rounded-lg p-4 border transition-all duration-200 cursor-pointer hover:shadow-md ${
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
                                : 'bg-surface-container text-primary'
                            }`}
                          >
                            {station.id}
                          </span>
                          {station.sensorStatus === 'ESTIMATED' && (
                            <span
                              className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-indigo-50 text-status-inferred border border-status-inferred/30"
                              title="Sensor Offline - Telemetry Inferred"
                            >
                              INFERRED
                            </span>
                          )}
                        </div>

                        <span
                          className={`text-[10px] font-bold uppercase px-1.5 py-0.2 rounded ${
                            isCritical
                              ? 'text-status-critical bg-red-100'
                              : isPredicted
                              ? 'text-status-predicted bg-orange-100'
                              : isWatch
                              ? 'text-status-watch bg-amber-100'
                              : 'text-status-normal bg-emerald-100'
                          }`}
                        >
                          {station.status}
                        </span>
                      </div>

                      {/* Station Name */}
                      <h4 className="font-body-md text-body-md font-semibold text-primary mb-3 line-clamp-1">
                        {station.name}
                      </h4>

                      {/* Metrics Line */}
                      <div className="grid grid-cols-2 gap-2 text-xs font-data-mono mb-3">
                        <div>
                          <span className="text-[10px] text-on-surface-variant block font-sans">Cycle Time</span>
                          <span
                            className={`font-bold ${
                              station.currentCycleTime > station.cycleTimeLimit
                                ? 'text-status-critical'
                                : station.currentCycleTime > 59.0
                                ? 'text-status-watch'
                                : 'text-primary'
                            }`}
                          >
                            {station.currentCycleTime.toFixed(1)}s
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] text-on-surface-variant block font-sans">Risk Score</span>
                          <span
                            className={`font-bold ${
                              station.riskScore >= 75
                                ? 'text-status-critical'
                                : station.riskScore >= 35
                                ? 'text-status-predicted'
                                : 'text-status-normal'
                            }`}
                          >
                            {station.riskScore}%
                          </span>
                        </div>
                      </div>

                      {/* Buffer bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] text-on-surface-variant">
                          <span>Buffer</span>
                          <span className="font-data-mono">{station.bufferCapacityPercent}%</span>
                        </div>
                        <div className="w-full bg-surface-container-high rounded-full h-1">
                          <div
                            className={`h-1 rounded-full ${
                              station.bufferCapacityPercent > 85
                                ? 'bg-status-critical'
                                : station.bufferCapacityPercent > 60
                                ? 'bg-status-watch'
                                : 'bg-status-normal'
                            }`}
                            style={{ width: `${station.bufferCapacityPercent}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Station 18 Anomaly Badge */}
                      {isS18 && isCritical && (
                        <div className="mt-3 pt-2 border-t border-status-critical/30 flex items-center gap-1 text-[11px] font-bold text-status-critical">
                          <span className="material-symbols-outlined text-[14px]">warning</span>
                          <span>Breach in ~{station.predictedBreachVehicles} vehicles</span>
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
