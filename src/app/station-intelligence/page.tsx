'use client';

import React, { useState } from 'react';
import { useSimulation } from '../../context/SimulationContext';
import Link from 'next/link';

export default function StationIntelligencePage() {
  const { state, setSelectedStationId, executeSupervisorAction } = useSimulation();
  const [activeStationId, setActiveStationId] = useState<string>('S18');

  const station = state.stations.find((s) => s.id === activeStationId) || state.stations[0];
  const isS18 = station.id === 'S18';

  return (
    <div className="max-w-[1600px] mx-auto pb-12 w-full">
      {/* Station Selector Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-3 mb-4 sm:mb-6 shadow-sm gap-2">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <span className="font-label-caps text-xs text-on-surface-variant uppercase font-bold">Select Station:</span>
          <select
            value={activeStationId}
            onChange={(e) => {
              setActiveStationId(e.target.value);
              setSelectedStationId(e.target.value);
            }}
            className="bg-surface-container-low border border-outline-variant rounded-lg px-3 py-1.5 min-h-[40px] font-data-mono text-xs sm:text-sm font-bold text-primary focus:outline-none focus:ring-1 focus:ring-primary w-full sm:w-auto"
          >
            {state.stations.map((s) => (
              <option key={s.id} value={s.id}>
                {s.id} — {s.name} ({s.status})
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
              station.status === 'CRITICAL'
                ? 'bg-status-critical text-white'
                : station.status === 'PREDICTED'
                ? 'bg-status-predicted text-white'
                : station.status === 'WATCH'
                ? 'bg-status-watch text-white'
                : 'bg-status-normal/10 text-status-normal border border-status-normal/30'
            }`}
          >
            Status: {station.status}
          </span>
        </div>
      </div>

      {/* Header Section */}
      <div className="mb-4 sm:mb-stack-lg flex flex-col md:flex-row justify-between items-start md:items-end gap-3 sm:gap-4">
        <div>
          <h1 className="font-headline-sm sm:font-headline-lg text-headline-sm sm:text-headline-lg text-primary mb-1">
            Station Intelligence — {station.fullName}
          </h1>
          <p className="font-body-sm sm:font-body-md text-body-sm sm:text-body-md text-on-surface-variant flex items-center">
            <span className="material-symbols-outlined text-[16px] mr-1 text-secondary">location_on</span>
            Line 3 • {station.zone} • Active Production
          </p>
        </div>
        <div className="flex flex-wrap gap-2 sm:gap-3 w-full sm:w-auto">
          <Link
            href="/line-twin"
            className="flex-1 sm:flex-initial px-3 sm:px-4 py-2 min-h-[44px] bg-surface-container-lowest border border-outline-variant rounded-lg font-body-sm text-body-sm font-medium hover:border-primary transition-colors flex items-center justify-center shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px] mr-1 sm:mr-2">precision_manufacturing</span>
            Factory View
          </Link>
          <button
            onClick={() => executeSupervisorAction('REC-001', 'Dispatch Maintenance')}
            className="flex-1 sm:flex-initial px-3 sm:px-4 py-2 min-h-[44px] bg-status-recommended text-white rounded-lg font-body-sm text-body-sm font-semibold shadow-sm hover:opacity-90 transition-opacity flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[18px] mr-1 sm:mr-2">auto_awesome</span>
            Recommend Adjustments
          </button>
        </div>
      </div>

      {/* Bento Grid Layout: Metrics & Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-gutter mb-4 sm:mb-6">
        {/* Summary Metrics (Left Column - Span 3 on desktop, 3-card row on tablet, 1-col on mobile) */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 sm:gap-stack-md">
          {/* Metric Card 1: Current Cycle Time */}
          <div className="bg-surface-container-lowest border border-surface-variant rounded-xl p-3 sm:p-stack-md hover:border-primary transition-colors shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-bold">
                Current Cycle Time
              </span>
              <span className="material-symbols-outlined text-[18px] text-on-surface-variant">timer</span>
            </div>
            <div className="flex items-baseline gap-2 mt-2 sm:mt-4">
              <span className="text-3xl sm:text-4xl font-bold text-primary tracking-tight">
                {station.currentCycleTime.toFixed(1)}
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">sec</span>
            </div>
            <div
              className={`mt-2 sm:mt-4 font-body-sm text-body-sm flex items-center font-medium ${
                station.currentCycleTime > station.targetCycleTime ? 'text-status-critical' : 'text-status-normal'
              }`}
            >
              <span className="material-symbols-outlined text-[14px] mr-1">
                {station.currentCycleTime > station.targetCycleTime ? 'trending_up' : 'check'}
              </span>
              {station.currentCycleTime > station.targetCycleTime
                ? `+${(station.currentCycleTime - station.targetCycleTime).toFixed(1)}s vs baseline`
                : 'Nominal baseline'}
            </div>
          </div>

          {/* Metric Card 2: Expected Limit */}
          <div className="bg-surface-container-lowest border border-surface-variant rounded-xl p-3 sm:p-stack-md hover:border-primary transition-colors shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-bold">
                Expected Limit
              </span>
              <span className="material-symbols-outlined text-[18px] text-on-surface-variant">rule</span>
            </div>
            <div className="flex items-baseline gap-2 mt-2 sm:mt-4">
              <span className="text-3xl sm:text-4xl font-bold text-primary tracking-tight">
                {station.cycleTimeLimit.toFixed(1)}
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">sec</span>
            </div>
            <div className="mt-2 sm:mt-4 text-on-surface-variant font-body-sm text-body-sm flex items-center font-medium">
              <span className="material-symbols-outlined text-[14px] mr-1 text-status-normal">check_circle</span>
              Operating Threshold Upper Bound
            </div>
          </div>

          {/* Metric Card 3: Predicted Breach Horizon */}
          <div className="bg-surface-container-lowest border-2 border-status-predicted rounded-xl p-3 sm:p-stack-md shadow-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-status-predicted opacity-5"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-2">
                <span className="font-label-caps text-label-caps text-status-predicted uppercase tracking-wider font-bold flex items-center gap-1">
                  Predicted Breach Horizon
                  <span className="material-symbols-outlined text-[14px]">warning</span>
                </span>
              </div>
              <div className="flex items-baseline gap-2 mt-2 sm:mt-4">
                <span className="text-3xl sm:text-4xl font-bold text-status-predicted tracking-tight">
                  ~{station.predictedBreachVehicles}
                </span>
                <span className="font-body-sm text-body-sm text-status-predicted">vehicles</span>
              </div>
              <div className="mt-2 sm:mt-4 font-body-sm text-body-sm text-status-predicted flex items-center font-medium">
                <span className="material-symbols-outlined text-[14px] mr-1">update</span>
                Est. {station.predictedBreachMinutes} mins to breach
              </div>
            </div>
          </div>
        </div>

        {/* Main Chart Area (Center/Right - Span 9) */}
        <div className="lg:col-span-9 bg-surface-container-lowest border border-surface-variant rounded-xl p-3 sm:p-stack-md flex flex-col shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-2 sm:gap-3">
            <div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-primary">
                Cycle-Time Trend & Trajectory
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                Historical measured telemetry vs statistical AI-predicted trajectory.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 sm:gap-4 text-xs font-bold">
              <div className="flex items-center gap-1.5">
                <div className="w-3.5 h-1 bg-secondary rounded-full"></div>
                <span className="text-primary">Measured</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3.5 h-1 border-t-2 border-dashed border-status-predicted"></div>
                <span className="text-primary">Predicted</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3.5 h-1 bg-status-critical/60 rounded-full"></div>
                <span className="text-primary">Limit ({station.cycleTimeLimit}s)</span>
              </div>
            </div>
          </div>

          {/* Precise Industrial Chart Representation */}
          <div className="flex-1 min-h-[240px] sm:min-h-[300px] grid-chart-bg relative w-full rounded border border-outline-variant/40 overflow-hidden">
            {/* Y-Axis Labels */}
            <div className="absolute left-1.5 sm:left-2 top-3 bottom-8 flex flex-col justify-between text-on-surface-variant font-data-mono text-[10px] sm:text-[11px] z-20">
              <span>64s</span>
              <span>62s</span>
              <span>60s</span>
              <span>58s</span>
              <span>56s</span>
            </div>

            {/* Limit Line (Red) */}
            <div className="absolute top-[28%] left-[32px] sm:left-[40px] right-0 h-px bg-status-critical z-10 border-t border-dashed border-status-critical"></div>
            <div className="absolute top-[28%] right-2 sm:right-3 -mt-3 text-status-critical font-data-mono text-[9px] sm:text-[10px] font-bold bg-white/90 px-1.5 py-0.5 rounded border border-status-critical/30 z-20">
              LIMIT ({station.cycleTimeLimit.toFixed(1)}s)
            </div>

            {/* SVG Data Lines */}
            <svg
              className="absolute top-4 left-[32px] sm:left-[40px] right-0 bottom-8 h-[calc(100%-48px)] w-[calc(100%-32px)] sm:w-[calc(100%-40px)] z-20"
              preserveAspectRatio="none"
              viewBox="0 0 100 100"
            >
              {/* Measured Line (Solid Blue) */}
              <path
                d="M 0,80 L 12,76 L 25,78 L 38,68 L 50,60 L 62,50 L 70,42"
                fill="none"
                stroke="#0058be"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* Predicted Line (Dashed Orange) */}
              <path
                d="M 70,42 L 80,32 L 90,18 L 100,8"
                fill="none"
                stroke="#F97316"
                strokeDasharray="4 4"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />

              {/* Current Point Marker */}
              <circle cx="70" cy="42" r="4" fill="#0058be" />
              <circle cx="70" cy="42" r="8" fill="#0058be" opacity="0.2" className="animate-ping" />

              {/* Breach Area Highlight */}
              <rect x="85" y="0" width="15" height="100" fill="#F97316" opacity="0.08" />
            </svg>

            {/* Breach Annotation Badge */}
            <div className="absolute top-[12%] right-[4%] bg-status-predicted text-white px-2 py-0.5 sm:px-2.5 sm:py-1 rounded text-[9px] sm:text-[10px] font-bold z-30 flex items-center shadow-md">
              <span className="material-symbols-outlined text-[12px] sm:text-[14px] mr-1">warning</span>
              BREACH (~{station.predictedBreachVehicles} VEH)
            </div>

            {/* X-Axis Labels */}
            <div className="absolute bottom-2 left-[32px] sm:left-[40px] right-0 flex justify-between px-2 sm:px-4 text-on-surface-variant font-data-mono text-[9px] sm:text-[11px]">
              <span>T-30m</span>
              <span>T-20m</span>
              <span>T-10m</span>
              <span className="font-bold text-primary bg-white px-1 rounded border border-outline-variant">NOW</span>
              <span className="text-status-predicted font-bold">+{station.predictedBreachVehicles} Veh</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Risk Explanation & Sensor Lineage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-gutter">
        {/* Risk Explanation (Left - Span 5) */}
        <div className="lg:col-span-5 bg-surface-container-lowest border border-surface-variant rounded-xl p-3 sm:p-stack-md shadow-sm flex flex-col">
          <h3 className="font-headline-sm text-headline-sm font-bold text-primary mb-3 sm:mb-4 flex items-center">
            <span className="material-symbols-outlined mr-2 text-secondary">psychology</span>
            Risk Signal Explainability
          </h3>

          <div className="space-y-3 flex-1">
            {/* Signal 1 */}
            <div className="flex items-start gap-2.5 sm:gap-3 p-3 sm:p-3.5 bg-surface rounded-lg border border-outline-variant/50">
              <div className="w-2.5 h-2.5 mt-1.5 rounded-full bg-status-critical shrink-0"></div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-body-md text-body-md font-bold text-primary">Cycle-Time Drift</span>
                  <span className="bg-status-critical text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wide">
                    HIGH
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Robot arm J3 axis torque showing unexpected resistance during sash positioning phase (+2.1s).
                </p>
              </div>
            </div>

            {/* Signal 2 */}
            <div className="flex items-start gap-2.5 sm:gap-3 p-3 sm:p-3.5 bg-surface rounded-lg border border-outline-variant/50">
              <div className="w-2.5 h-2.5 mt-1.5 rounded-full bg-status-watch shrink-0"></div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-body-md text-body-md font-bold text-primary">Vision System Latency</span>
                  <span className="bg-status-watch text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wide">
                    MED
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Image capture alignment taking +200ms longer than standard baseline on upper B-pillar datum.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sensor Coverage & Data Lineage (Right - Span 7) */}
        <div className="lg:col-span-7 bg-surface-container-lowest border border-surface-variant rounded-xl p-3 sm:p-stack-md shadow-sm flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 sm:mb-4 gap-1">
            <h3 className="font-headline-sm text-headline-sm font-bold text-primary flex items-center">
              <span className="material-symbols-outlined mr-2 text-secondary">hub</span>
              Sensor Coverage & Data Lineage
            </h3>
            <span className="text-xs text-on-surface-variant font-data-mono">
              Integrity Score: {station.sensorStatus === 'ESTIMATED' ? '78%' : '99%'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 flex-1">
            {/* Direct Measured */}
            <div className="border border-outline-variant/50 bg-surface rounded-lg p-3 sm:p-4 flex flex-col">
              <h4 className="font-label-caps text-label-caps text-on-surface-variant uppercase font-bold mb-3 sm:mb-4 border-b border-outline-variant/50 pb-2 tracking-wider">
                Direct Measured Data
              </h4>
              <ul className="space-y-2.5 sm:space-y-3.5 flex-1">
                <li className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-secondary">memory</span>
                    <span className="font-medium text-primary">PLC Timestamps</span>
                  </div>
                  <span className="text-[10px] font-bold bg-blue-50 text-secondary border border-secondary/30 px-2 py-0.5 rounded">
                    MEASURED
                  </span>
                </li>
                <li className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-secondary">videocam</span>
                    <span className="font-medium text-primary">Optical Alignment</span>
                  </div>
                  <span className="text-[10px] font-bold bg-blue-50 text-secondary border border-secondary/30 px-2 py-0.5 rounded">
                    MEASURED
                  </span>
                </li>
                <li className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-secondary">speed</span>
                    <span className="font-medium text-primary">Torque Tool A2</span>
                  </div>
                  <span className="text-[10px] font-bold bg-blue-50 text-secondary border border-secondary/30 px-2 py-0.5 rounded">
                    MEASURED
                  </span>
                </li>
              </ul>
            </div>

            {/* AI-Inferred Estimates */}
            <div className="border border-outline-variant/50 bg-surface-bright rounded-lg p-3 sm:p-4 flex flex-col">
              <h4 className="font-label-caps text-label-caps text-on-surface-variant uppercase font-bold mb-3 sm:mb-4 border-b border-outline-variant/50 pb-2 tracking-wider">
                AI-Inferred Estimates
              </h4>
              <ul className="space-y-2.5 sm:space-y-3.5 flex-1">
                <li className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-status-inferred">network_node</span>
                    <span className="font-medium text-primary">J3 Joint Friction</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="text-[10px] sm:text-[11px] font-medium text-status-inferred">92% Conf</span>
                    <span className="text-[10px] font-bold bg-indigo-50 text-status-inferred border border-status-inferred/30 px-1.5 sm:px-2 py-0.5 rounded">
                      INFERRED
                    </span>
                  </div>
                </li>
                <li className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-status-inferred">thermostat</span>
                    <span className="font-medium text-primary">Thermal Expansion</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="text-[10px] sm:text-[11px] font-medium text-status-inferred">78% Conf</span>
                    <span className="text-[10px] font-bold bg-indigo-50 text-status-inferred border border-status-inferred/30 px-1.5 sm:px-2 py-0.5 rounded">
                      INFERRED
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Transparency Banner */}
      <div className="mt-4 sm:mt-6 flex items-center justify-center text-on-surface-variant font-body-sm text-body-sm bg-surface-container-low p-2.5 rounded-lg border border-outline-variant/50 shadow-sm text-center">
        <span className="material-symbols-outlined text-[16px] mr-2 text-secondary shrink-0">info</span>
        <span>Analysis identifies probable contributors based on statistical correlation, not definitive causation.</span>
      </div>
    </div>
  );
}
