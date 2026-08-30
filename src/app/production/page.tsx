'use client';

import React, { useState } from 'react';
import { useSimulation } from '../../context/SimulationContext';

export default function ProductionPage() {
  const { state, stepVehicle } = useSimulation();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PASS' | 'WARN' | 'DEFECT'>('ALL');

  const filteredVehicles = state.recentVehicles.filter((v) => {
    const matchesSearch =
      v.vehicleId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.vin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.operator.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || v.qualityStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-[1600px] mx-auto pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-stack-lg">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-label-caps text-xs text-secondary font-bold uppercase tracking-wider">
              MES Factory Stream
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-status-normal/10 text-status-normal border border-status-normal/30">
              Live Vehicle Log
            </span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-primary">Production Records & Telemetry</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Live simulated vehicle stream recording cycle times, torque readings, and quality inspection gates.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={stepVehicle}
            className="px-4 py-2 bg-primary text-white rounded-lg text-xs font-bold hover:bg-slate-deep transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <span className="material-symbols-outlined text-sm">add_circle</span>
            <span>Produce Next Vehicle (+1)</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 mb-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">
            search
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search VIN, Vehicle ID, Operator..."
            className="w-full pl-9 pr-4 py-2 bg-surface-container-low border border-outline-variant rounded-lg font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <span className="text-xs text-on-surface-variant font-label-caps uppercase">Quality Status:</span>
          {(['ALL', 'PASS', 'WARN', 'DEFECT'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                statusFilter === st
                  ? 'bg-primary text-white'
                  : 'bg-surface-container text-on-surface-variant hover:text-primary'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Production Table */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-surface-container-low text-on-surface-variant font-label-caps uppercase border-b border-outline-variant">
              <tr>
                <th className="py-3 px-4 text-left">Vehicle ID</th>
                <th className="py-3 px-4 text-left">Model / VIN</th>
                <th className="py-3 px-4 text-left">Active Station</th>
                <th className="py-3 px-4 text-left">Cycle Time</th>
                <th className="py-3 px-4 text-left">Torque</th>
                <th className="py-3 px-4 text-left">Temp / Vib</th>
                <th className="py-3 px-4 text-left">Shift / Operator</th>
                <th className="py-3 px-4 text-left">Timestamp</th>
                <th className="py-3 px-4 text-right">Quality Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40">
              {filteredVehicles.map((veh) => {
                const isWarn = veh.qualityStatus === 'WARN';
                const isDefect = veh.qualityStatus === 'DEFECT';

                return (
                  <tr key={veh.vehicleId} className="hover:bg-surface transition-colors">
                    <td className="py-3 px-4 font-data-mono font-bold text-primary">{veh.vehicleId}</td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-primary">{veh.model}</div>
                      <div className="font-data-mono text-[10px] text-on-surface-variant">{veh.vin}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-data-mono font-bold bg-surface-container px-2 py-0.5 rounded text-primary">
                        {veh.currentStationId}
                      </span>{' '}
                      <span className="text-on-surface-variant text-[11px] ml-1">{veh.stationName}</span>
                    </td>
                    <td className="py-3 px-4 font-data-mono">
                      <span
                        className={`font-bold ${
                          veh.cycleTime > 61 ? 'text-status-critical' : veh.cycleTime > 59 ? 'text-status-watch' : 'text-primary'
                        }`}
                      >
                        {veh.cycleTime.toFixed(1)}s
                      </span>
                    </td>
                    <td className="py-3 px-4 font-data-mono">{veh.torque} Nm</td>
                    <td className="py-3 px-4 font-data-mono text-on-surface-variant">
                      {veh.temperature}°C • {veh.vibration}G
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-primary">{veh.operator}</div>
                      <div className="text-[10px] text-on-surface-variant">{veh.shift}</div>
                    </td>
                    <td className="py-3 px-4 font-data-mono text-on-surface-variant">{veh.timestamp}</td>
                    <td className="py-3 px-4 text-right">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          isDefect
                            ? 'bg-status-critical text-white'
                            : isWarn
                            ? 'bg-status-watch text-white'
                            : 'bg-status-normal/10 text-status-normal'
                        }`}
                      >
                        {veh.qualityStatus}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
