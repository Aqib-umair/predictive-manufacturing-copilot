'use client';

import React from 'react';
import { useSimulation } from '../../context/SimulationContext';
import Link from 'next/link';

export const StationDrawer: React.FC = () => {
  const { isDrawerOpen, setIsDrawerOpen, selectedStation } = useSimulation();

  if (!isDrawerOpen || !selectedStation) return null;

  const isPredictedOrCritical = selectedStation.status === 'PREDICTED' || selectedStation.status === 'CRITICAL';

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-sm transition-opacity">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-full sm:max-w-md bg-surface-container-lowest border-l border-outline-variant shadow-2xl flex flex-col p-4 sm:p-6 overflow-y-auto animate-in slide-in-from-right duration-300">
          {/* Drawer Header */}
          <div className="flex justify-between items-start pb-3 sm:pb-4 border-b border-outline-variant gap-2">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-data-mono font-bold text-xs sm:text-sm bg-surface-container px-2 py-0.5 rounded text-primary">
                  {selectedStation.id}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    selectedStation.status === 'CRITICAL'
                      ? 'bg-status-critical text-white'
                      : selectedStation.status === 'PREDICTED'
                      ? 'bg-status-predicted text-white'
                      : selectedStation.status === 'WATCH'
                      ? 'bg-status-watch text-white'
                      : 'bg-status-normal/10 text-status-normal border border-status-normal/30'
                  }`}
                >
                  {selectedStation.status}
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-primary">{selectedStation.name}</h3>
              <p className="text-xs text-on-surface-variant mt-0.5">{selectedStation.zone}</p>
            </div>

            <button
              onClick={() => setIsDrawerOpen(false)}
              aria-label="Close drawer"
              className="p-2 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center shrink-0"
            >
              <span className="material-symbols-outlined text-[22px]">close</span>
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 my-4 sm:my-5">
            <div className="bg-surface-container-low border border-surface-variant rounded-lg p-2.5 sm:p-3">
              <span className="font-label-caps text-[9px] sm:text-[10px] text-on-surface-variant uppercase">Current Cycle</span>
              <div className="font-data-mono text-lg sm:text-xl font-bold text-primary mt-1">
                {selectedStation.currentCycleTime.toFixed(1)}s
              </div>
              <span className="text-[10px] sm:text-[11px] text-on-surface-variant">Limit: {selectedStation.cycleTimeLimit}s</span>
            </div>

            <div className="bg-surface-container-low border border-surface-variant rounded-lg p-2.5 sm:p-3">
              <span className="font-label-caps text-[9px] sm:text-[10px] text-on-surface-variant uppercase">Risk Score</span>
              <div
                className={`font-data-mono text-lg sm:text-xl font-bold mt-1 ${
                  selectedStation.riskScore >= 75
                    ? 'text-status-critical'
                    : selectedStation.riskScore >= 35
                    ? 'text-status-predicted'
                    : 'text-status-normal'
                }`}
              >
                {selectedStation.riskScore}%
              </div>
              <span className="text-[10px] sm:text-[11px] text-on-surface-variant truncate block">
                {selectedStation.predictedBreachVehicles < 50
                  ? `Breach: ~${selectedStation.predictedBreachVehicles} veh`
                  : 'Stable'}
              </span>
            </div>
          </div>

          {/* Telemetry Readouts */}
          <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
            <h4 className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
              Live Sensor Telemetry
            </h4>

            <div className="bg-surface border border-outline-variant/60 rounded-lg p-3 sm:p-3.5 space-y-2 sm:space-y-2.5 font-data-mono text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-outline-variant/30">
                <span className="text-on-surface-variant">Torque Reading:</span>
                <span className="font-bold text-primary">{selectedStation.torqueNm} Nm</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-outline-variant/30">
                <span className="text-on-surface-variant">Operating Temp:</span>
                <span className="font-bold text-primary">{selectedStation.temperatureC} °C</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-outline-variant/30">
                <span className="text-on-surface-variant">Vibration G-Force:</span>
                <span className="font-bold text-primary">{selectedStation.vibrationG} G</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-on-surface-variant">Buffer Capacity:</span>
                <span
                  className={`font-bold ${
                    selectedStation.bufferCapacityPercent > 80 ? 'text-status-critical' : 'text-primary'
                  }`}
                >
                  {selectedStation.bufferCapacityPercent}%
                </span>
              </div>
            </div>
          </div>

          {/* Direct vs Inferred Sensors */}
          <div className="space-y-2.5 sm:space-y-3 mb-5 sm:mb-6">
            <h4 className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
              Sensor Lineage & Integrity
            </h4>

            {selectedStation.sensorStatus === 'ESTIMATED' ? (
              <div className="p-3 bg-status-inferred/10 border border-status-inferred/30 rounded-lg">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-xs text-status-inferred flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">sensors_off</span>
                    Sensor Gap Active (Inferred)
                  </span>
                  <span className="text-[10px] font-bold bg-white text-status-inferred px-2 py-0.5 rounded border border-status-inferred/30">
                    {Math.round(selectedStation.sensorConfidence * 100)}% Conf
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {selectedStation.sensorUnavailableName || 'Physical sensor offline'} — condition inferred via
                  upstream/downstream correlation.
                </p>
              </div>
            ) : (
              <div className="p-3 bg-blue-50 border border-secondary/20 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-secondary flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    Direct Measured Hardware
                  </span>
                  <span className="text-[10px] font-bold bg-white text-secondary px-2 py-0.5 rounded border border-secondary/30">
                    100% MEASURED
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-auto pt-3 sm:pt-4 border-t border-outline-variant space-y-2">
            <Link
              href={`/station-intelligence?station=${selectedStation.id}`}
              onClick={() => setIsDrawerOpen(false)}
              className="w-full py-2.5 min-h-[44px] bg-primary text-white font-bold text-xs sm:text-sm rounded-lg hover:bg-slate-deep transition-colors flex items-center justify-center gap-2"
            >
              <span>Deep Dive Station Intelligence</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>

            {isPredictedOrCritical && (
              <Link
                href="/recommendations"
                onClick={() => setIsDrawerOpen(false)}
                className="w-full py-2.5 min-h-[44px] bg-status-recommended text-white font-bold text-xs sm:text-sm rounded-lg hover:bg-status-recommended/90 transition-colors flex items-center justify-center gap-2"
              >
                <span>View AI Recommendations</span>
                <span className="material-symbols-outlined text-sm">auto_awesome</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
