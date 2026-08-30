'use client';

import React from 'react';
import { useSimulation } from '../context/SimulationContext';
import Link from 'next/link';

export default function OverviewPage() {
  const { state, setSelectedStationId, setIsDrawerOpen, executeSupervisorAction } = useSimulation();

  const s18 = state.stations.find((s) => s.id === 'S18') || state.stations[0];
  const s18Cycle = s18.currentCycleTime;
  const s18Risk = s18.riskScore;

  const handleStationClick = (stationId: string) => {
    setSelectedStationId(stationId);
    setIsDrawerOpen(true);
  };

  return (
    <div className="max-w-[1600px] mx-auto pb-10 w-full">
      {/* Header Section */}
      <div className="mb-4 sm:mb-stack-lg max-w-4xl flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="font-headline-sm sm:font-headline-lg text-headline-sm sm:text-headline-lg text-primary mb-1 sm:mb-stack-sm tracking-tight">
            Production Intelligence
          </h1>
          <p className="font-body-md sm:font-body-lg text-body-md sm:text-body-lg text-on-surface-variant">
            Understand the current condition of the vehicle assembly line and identify emerging risks early.
          </p>
        </div>

        {/* Live Scenario indicator */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-label-caps text-[10px] sm:text-xs text-on-surface-variant uppercase">Current Scenario:</span>
          <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold bg-secondary-container/15 text-secondary border border-secondary/30">
            {state.currentScenario.replace('_', ' ').toUpperCase()}
          </span>
        </div>
      </div>

      {/* 1. Key Numbers (Bento Grid Style) - 1 col on <375px, 2 col on mobile/tablet, 4 col on desktop */}
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-gutter mb-4 sm:mb-stack-lg">
        {/* Card 1: Vehicles Produced */}
        <div className="bg-surface-container-lowest border border-surface-variant rounded-lg p-3 sm:p-stack-md hover:border-primary transition-colors duration-200 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
              Vehicles Produced
            </span>
            <span className="material-symbols-outlined text-status-normal text-sm">trending_up</span>
          </div>
          <div className="font-headline-md text-headline-md text-primary font-bold">
            {state.totalVehiclesProduced.toLocaleString()}
          </div>
          <div className="font-body-sm text-body-sm text-on-surface-variant mt-1">
            Shift 1 target: {state.targetVehicles.toLocaleString()}
          </div>
        </div>

        {/* Card 2: Line Efficiency */}
        <div className="bg-surface-container-lowest border border-surface-variant rounded-lg p-3 sm:p-stack-md hover:border-primary transition-colors duration-200 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
              Line Efficiency
            </span>
            <span
              className={`material-symbols-outlined text-sm ${
                state.lineEfficiency < 90 ? 'text-status-critical' : 'text-status-watch'
              }`}
            >
              warning
            </span>
          </div>
          <div className="font-headline-md text-headline-md text-primary font-bold">
            {state.lineEfficiency.toFixed(1)}%
          </div>
          <div
            className={`font-body-sm text-body-sm mt-1 font-medium ${
              state.lineEfficiency < 95 ? 'text-status-watch' : 'text-status-normal'
            }`}
          >
            {state.lineEfficiency < 95 ? '-2.1% from baseline' : '+0.5% vs target'}
          </div>
        </div>

        {/* Card 3: Predicted Issues */}
        <div className="bg-surface-container-lowest border border-surface-variant rounded-lg p-3 sm:p-stack-md hover:border-primary transition-colors duration-200 shadow-sm bg-gradient-to-br from-surface-container-lowest to-surface-container-low">
          <div className="flex justify-between items-start mb-2">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
              Predicted Issues
            </span>
            <span className="material-symbols-outlined text-status-predicted text-sm">online_prediction</span>
          </div>
          <div className="font-headline-md text-headline-md text-status-predicted font-bold">
            {state.predictedIssuesCount}
          </div>
          <div className="font-body-sm text-body-sm text-on-surface-variant mt-1">Within next 60 mins</div>
        </div>

        {/* Card 4: Critical Stations */}
        <div
          className={`rounded-lg p-3 sm:p-stack-md shadow-sm transition-colors ${
            state.criticalStationsCount > 0
              ? 'bg-status-critical text-on-error'
              : 'bg-surface-container-lowest border border-surface-variant'
          }`}
        >
          <div className="flex justify-between items-start mb-2">
            <span
              className={`font-label-caps text-label-caps uppercase tracking-wider ${
                state.criticalStationsCount > 0 ? 'text-on-error/80' : 'text-on-surface-variant'
              }`}
            >
              Critical Stations
            </span>
            <span
              className={`material-symbols-outlined text-sm ${
                state.criticalStationsCount > 0 ? 'text-on-error' : 'text-status-normal'
              }`}
            >
              emergency
            </span>
          </div>
          <div
            className={`font-headline-md text-headline-md font-bold ${
              state.criticalStationsCount > 0 ? 'text-white' : 'text-primary'
            }`}
          >
            {state.criticalStationsCount}
          </div>
          <div
            className={`font-body-sm text-body-sm mt-1 ${
              state.criticalStationsCount > 0 ? 'text-on-error/90 font-medium' : 'text-on-surface-variant'
            }`}
          >
            {state.criticalStationsCount > 0 ? 'S18 requires attention' : 'All stations nominal'}
          </div>
        </div>
      </div>

      {/* 2. Live Assembly Line (Topology visualization) */}
      <div className="bg-surface-container-lowest border border-surface-variant rounded-lg p-3 sm:p-stack-md mb-4 sm:mb-stack-lg shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 sm:mb-stack-md gap-2">
          <div>
            <h2 className="font-headline-sm text-headline-sm font-semibold text-primary">
              Live Assembly Line Topology
            </h2>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Click any station to open telemetry inspection panel
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 font-label-caps text-[10px] sm:text-label-caps text-on-surface-variant">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-status-normal"></span> Normal
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-status-watch"></span> Watch
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-status-predicted"></span> Predicted
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-status-critical"></span> Critical
            </span>
          </div>
        </div>

        {/* Scrollable container with mobile indicator */}
        <div className="relative w-full overflow-x-auto pb-4 pt-2 no-scrollbar scroll-smooth">
          <div className="flex min-w-max px-2 sm:px-4 items-center">
            {/* Block 1: Normal Stamping */}
            <div className="flex gap-8 sm:gap-10 mr-8 sm:mr-10 relative group">
              <div className="absolute inset-0 bg-status-normal/5 rounded-full -m-4 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              {['S01', 'S02', 'S03', 'S04'].map((id) => (
                <div
                  key={id}
                  onClick={() => handleStationClick(id)}
                  className="station-node flex flex-col items-center gap-2 cursor-pointer hover:scale-110 transition-transform min-w-[32px]"
                >
                  <div className="w-6 h-6 rounded-full border-2 border-status-normal bg-surface-container-lowest station-dot flex items-center justify-center"></div>
                  <span className="font-data-mono text-data-mono text-on-surface-variant text-[10px]">{id}</span>
                </div>
              ))}
            </div>

            {/* Block 2: Watch Zone S11 - S14 */}
            <div className="flex gap-8 sm:gap-10 mr-8 sm:mr-10 relative group">
              <div className="absolute inset-0 bg-status-watch/5 rounded-full -m-4 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              {['S11', 'S12', 'S13', 'S14'].map((id) => {
                const st = state.stations.find((s) => s.id === id);
                const isWatch = st?.status === 'WATCH';
                const isEstimated = st?.sensorStatus === 'ESTIMATED';

                return (
                  <div
                    key={id}
                    onClick={() => handleStationClick(id)}
                    className="station-node flex flex-col items-center gap-2 cursor-pointer hover:scale-110 transition-transform min-w-[32px]"
                  >
                    <div
                      className={`w-6 h-6 rounded-full station-dot flex items-center justify-center ${
                        isWatch
                          ? 'bg-status-watch text-white shadow-[0_0_8px_rgba(245,158,11,0.5)]'
                          : 'border-2 border-status-normal bg-surface-container-lowest'
                      }`}
                    >
                      {isWatch && <span className="material-symbols-outlined text-[12px] font-bold">warning</span>}
                    </div>
                    <span
                      className={`font-data-mono text-data-mono text-[10px] ${
                        isWatch ? 'text-status-watch font-bold' : 'text-on-surface-variant'
                      }`}
                    >
                      {id} {isEstimated ? '✦' : ''}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Block 3: Predicted / Critical Zone S17, S18, S19 */}
            <div className="flex gap-8 sm:gap-10 mr-8 sm:mr-10 relative group items-center">
              <div className="absolute inset-0 bg-status-predicted/5 rounded-lg -m-4 opacity-100 border border-status-predicted/20 border-dashed"></div>

              {/* S17: Predicted */}
              <div
                onClick={() => handleStationClick('S17')}
                className="station-node flex flex-col items-center gap-2 cursor-pointer z-10 hover:scale-110 transition-transform min-w-[32px]"
              >
                <div className="w-8 h-8 rounded-full border-2 border-status-predicted bg-surface-container-lowest station-dot flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-status-predicted animate-pulse"></div>
                </div>
                <span className="font-data-mono text-data-mono text-status-predicted font-bold text-[10px]">S17</span>
              </div>

              {/* S18: CRITICAL FOCUS NODE WITH RIPPLE */}
              <div
                onClick={() => handleStationClick('S18')}
                className="station-node flex flex-col items-center gap-2 cursor-pointer z-20 scale-125 mx-2 min-w-[36px]"
              >
                <div className="w-10 h-10 rounded-full bg-status-critical text-on-error station-dot flex items-center justify-center shadow-[0_0_15px_rgba(225,29,72,0.6)] ring-4 ring-status-critical/30 relative">
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    error
                  </span>
                  <span className="absolute w-full h-full rounded-full border border-status-critical pulse-critical-ring"></span>
                </div>
                <span className="font-data-mono text-data-mono text-status-critical font-bold mt-1 text-[12px]">
                  S18
                </span>
              </div>

              {/* S19: Normal */}
              <div
                onClick={() => handleStationClick('S19')}
                className="station-node flex flex-col items-center gap-2 cursor-pointer z-10 hover:scale-110 transition-transform min-w-[32px]"
              >
                <div className="w-6 h-6 rounded-full border-2 border-status-normal bg-surface-container-lowest station-dot flex items-center justify-center"></div>
                <span className="font-data-mono text-data-mono text-on-surface-variant text-[10px]">S19</span>
              </div>
            </div>

            {/* Block 4: Downstream & Final Inspection */}
            <div className="flex gap-8 sm:gap-10 relative group">
              {['S20', 'S23', 'S25', 'S31', 'S38', 'S39', 'S40'].map((id) => {
                const st = state.stations.find((s) => s.id === id);
                const isWatch = st?.status === 'WATCH';
                const isCrit = st?.status === 'CRITICAL';

                return (
                  <div
                    key={id}
                    onClick={() => handleStationClick(id)}
                    className="station-node flex flex-col items-center gap-2 cursor-pointer hover:scale-110 transition-transform min-w-[32px]"
                  >
                    <div
                      className={`w-6 h-6 rounded-full station-dot flex items-center justify-center ${
                        isCrit
                          ? 'bg-status-critical text-white'
                          : isWatch
                          ? 'border-2 border-status-watch bg-surface-container-lowest'
                          : 'border-2 border-status-normal bg-surface-container-lowest'
                      }`}
                    >
                      {isWatch && <span className="w-1.5 h-1.5 rounded-full bg-status-watch"></span>}
                    </div>
                    <span
                      className={`font-data-mono text-data-mono text-[10px] ${
                        isCrit
                          ? 'text-status-critical font-bold'
                          : isWatch
                          ? 'text-status-watch font-bold'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      {id}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile Swipe Hint */}
        <div className="text-[11px] text-on-surface-variant/80 md:hidden flex items-center justify-center gap-1 pt-1 border-t border-outline-variant/30 font-medium">
          <span className="material-symbols-outlined text-[14px]">swipe</span>
          <span>Scroll horizontally to inspect all 40 assembly stations</span>
        </div>
      </div>

      {/* Two Column Layout for Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-gutter">
        {/* Left Column: Top Risk Alert & Why? */}
        <div className="lg:col-span-1 flex flex-col gap-3 sm:gap-gutter">
          {/* 3. Top Risk Alert (Glassmorphism inspired card) */}
          <div className="bg-surface-container-lowest border-l-4 border-l-status-predicted border-t border-r border-b border-surface-variant rounded-r-lg p-3 sm:p-stack-md shadow-sm relative overflow-hidden">
            {/* Ambient glow */}
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-status-predicted/10 rounded-full blur-2xl"></div>

            <div className="flex justify-between items-start mb-3 relative z-10">
              <div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-status-predicted/10 text-status-predicted font-label-caps text-[10px] uppercase font-bold tracking-wider mb-2">
                  <span className="material-symbols-outlined text-[14px]">warning</span> Top Risk Alert
                </span>
                <h3 className="font-headline-sm text-headline-sm font-semibold text-primary">
                  Station 18: Door Assembly
                </h3>
              </div>
              <div className="text-right">
                <div className="font-headline-md text-headline-md font-bold text-status-predicted">{s18Risk}%</div>
                <div className="font-label-caps text-label-caps text-on-surface-variant">Predicted Risk</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-4 mb-4 relative z-10">
              <div>
                <div className="font-label-caps text-[10px] text-on-surface-variant uppercase mb-1">
                  Current Cycle Time
                </div>
                <div className="font-data-mono text-data-mono text-primary font-bold">
                  {s18Cycle.toFixed(1)}s{' '}
                  <span className="text-status-watch text-[11px] ml-1">
                    ↑ +{(s18Cycle - s18.targetCycleTime).toFixed(1)}s
                  </span>
                </div>
              </div>
              <div>
                <div className="font-label-caps text-[10px] text-on-surface-variant uppercase mb-1">
                  Target Cycle Time
                </div>
                <div className="font-data-mono text-data-mono text-on-surface-variant">
                  {s18.targetCycleTime.toFixed(1)}s
                </div>
              </div>
            </div>

            {/* Quick Station Deep Dive Link */}
            <Link
              href="/station-intelligence"
              className="relative z-10 text-xs font-bold text-secondary hover:underline flex items-center gap-1 mt-2 min-h-[36px]"
            >
              <span>View Full Station 18 Intelligence Analysis</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          {/* 4. Why? (Risk Contributors) */}
          <div className="bg-surface-container-lowest border border-surface-variant rounded-lg p-3 sm:p-stack-md flex-1 shadow-sm">
            <h4 className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider mb-3 sm:mb-4 border-b border-outline-variant pb-2">
              Primary Risk Contributors
            </h4>
            <div className="space-y-3 sm:space-y-4">
              {/* Contributor 1 */}
              <div>
                <div className="flex justify-between text-body-sm font-body-sm mb-1">
                  <span className="text-primary font-medium">Cycle-time drift</span>
                  <span className="font-data-mono text-on-surface-variant">45%</span>
                </div>
                <div className="w-full bg-surface-container-high rounded-full h-1.5">
                  <div className="bg-status-predicted h-1.5 rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>

              {/* Contributor 2 */}
              <div>
                <div className="flex justify-between text-body-sm font-body-sm mb-1">
                  <span className="text-primary font-medium">Torque variance (Tool A2)</span>
                  <span className="font-data-mono text-on-surface-variant">35%</span>
                </div>
                <div className="w-full bg-surface-container-high rounded-full h-1.5">
                  <div className="bg-status-watch h-1.5 rounded-full" style={{ width: '35%' }}></div>
                </div>
              </div>

              {/* Contributor 3 */}
              <div>
                <div className="flex justify-between text-body-sm font-body-sm mb-1">
                  <span className="text-primary font-medium">Upstream quality (S17)</span>
                  <span className="font-data-mono text-on-surface-variant">20%</span>
                </div>
                <div className="w-full bg-surface-container-high rounded-full h-1.5">
                  <div className="bg-status-inferred h-1.5 rounded-full" style={{ width: '20%' }}></div>
                </div>
              </div>
            </div>

            <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-outline-variant text-[11px] text-on-surface-variant flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-secondary shrink-0">info</span>
              <span>Weights derived from dynamic simulation regression model.</span>
            </div>
          </div>
        </div>

        {/* Right Column: Timeline & Action */}
        <div className="lg:col-span-2 flex flex-col gap-3 sm:gap-gutter">
          {/* 5. Prediction Timeline Chart */}
          <div className="bg-surface-container-lowest border border-surface-variant rounded-lg p-3 sm:p-stack-md flex-1 shadow-sm overflow-hidden">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-2">
              <div>
                <h3 className="font-headline-sm text-headline-sm font-semibold text-primary">
                  Cycle Time Prediction Timeline (S18)
                </h3>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Real-time trend trajectory extrapolated from simulated vehicle history
                </p>
              </div>
              <span className="px-2.5 py-1 bg-surface-container-high rounded text-[11px] font-data-mono text-on-surface-variant border border-outline-variant font-bold shrink-0">
                Threshold Limit: {s18.cycleTimeLimit.toFixed(1)}s
              </span>
            </div>

            {/* Precise Industrial Chart Visualizer */}
            <div className="relative h-44 sm:h-48 w-full border-b border-l border-outline-variant/50 ml-4 mb-4 sm:mb-6">
              {/* Y-axis labels */}
              <div className="absolute -left-6 top-0 font-data-mono text-[10px] text-on-surface-variant">64s</div>
              <div className="absolute -left-6 top-1/2 -translate-y-1/2 font-data-mono text-[10px] text-on-surface-variant">
                60s
              </div>
              <div className="absolute -left-6 bottom-0 font-data-mono text-[10px] text-on-surface-variant">56s</div>

              {/* Grid lines */}
              <div className="absolute w-full h-px bg-outline-variant/30 top-0"></div>
              <div className="absolute w-full h-px bg-outline-variant/30 top-1/4"></div>
              {/* Threshold line */}
              <div className="absolute w-full h-px bg-status-critical/30 top-1/2 border-dashed border-t border-status-critical/60"></div>
              <div className="absolute w-full h-px bg-outline-variant/30 top-3/4"></div>

              {/* "Now" Indicator */}
              <div className="absolute h-full w-px bg-primary/20 left-[60%] border-r border-dashed border-primary/40 z-0">
                <div className="absolute -top-5 -translate-x-1/2 bg-surface px-1 text-[10px] font-label-caps text-primary border border-outline-variant rounded font-bold">
                  NOW
                </div>
              </div>

              {/* Data Lines (SVG Render matching Stitch Design) */}
              <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                {/* Measured Data (Solid Indigo/Blue #6366F1) */}
                <path
                  d="M 0,80 L 10,75 L 20,78 L 30,70 L 40,65 L 50,55 L 60,40"
                  fill="none"
                  stroke="#6366F1"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                />

                {/* Predicted Data (Dashed Orange #F97316) */}
                <path
                  d="M 60,40 C 70,30 80,12 90,5"
                  fill="none"
                  stroke="#F97316"
                  strokeDasharray="4 4"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                />

                {/* Breach Point Circle */}
                <circle cx="85" cy="15" r="4" fill="#E11D48" className="animate-pulse" />
              </svg>

              {/* Area shading for uncertainty */}
              <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path d="M 60,40 C 70,20 80,0 90,-5 L 90,20 C 80,30 70,45 60,40 Z" fill="#F97316" />
              </svg>
            </div>

            {/* X-axis labels / Context */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center ml-4 gap-2">
              <div className="text-[11px] font-body-sm text-on-surface-variant flex items-center gap-1.5">
                <div className="w-3 h-0.5 bg-status-inferred"></div> Past 20 Vehicles (Measured)
              </div>
              <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-1">
                <div className="text-[11px] font-body-sm text-on-surface-variant flex items-center gap-1.5">
                  <div className="w-3 h-0.5 bg-status-predicted border-b border-dashed border-status-predicted"></div>{' '}
                  Predicted Trajectory
                </div>
                <div className="bg-status-critical/10 text-status-critical border border-status-critical/20 px-2 py-0.5 rounded text-[11px] font-bold inline-flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">warning</span> Breach: ~
                  {s18.predictedBreachVehicles} vehicles
                </div>
              </div>
            </div>
          </div>

          {/* 6. Recommended Action (AI Driven) */}
          <div className="bg-surface-container-lowest border border-status-recommended/30 rounded-lg p-3 sm:p-stack-md flex flex-col sm:flex-row items-start sm:items-center justify-between shadow-[0_4px_20px_rgba(6,182,212,0.08)] gap-4">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-status-recommended/10 flex items-center justify-center shrink-0 mt-0.5">
                <span
                  className="material-symbols-outlined text-status-recommended text-lg sm:text-xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  auto_awesome
                </span>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h4 className="font-label-caps text-label-caps text-status-recommended uppercase tracking-wider font-bold">
                    AI Recommended Action
                  </h4>
                  <span className="text-[10px] font-bold bg-cyan-50 text-status-recommended border border-status-recommended/30 px-1.5 py-0.2 rounded">
                    Confidence: 94%
                  </span>
                </div>
                <p className="font-body-md text-body-md text-primary font-semibold mb-1">
                  Inspect Torque Tool A2 and verify door hinge alignment.
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Torque variance pattern strongly correlates with impending cycle-time breach based on historical S18
                  data.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2 w-full sm:w-auto shrink-0">
              <button
                onClick={() => executeSupervisorAction('REC-001', 'Dispatch Maintenance')}
                className="px-4 py-2.5 min-h-[44px] bg-status-recommended text-white font-body-sm text-body-sm font-semibold rounded-lg hover:bg-status-recommended/90 transition-colors shadow-sm whitespace-nowrap text-center flex items-center justify-center gap-1"
              >
                <span className="material-symbols-outlined text-base">engineering</span>
                <span>Dispatch Maintenance</span>
              </button>
              <Link
                href="/root-cause"
                className="px-4 py-2 min-h-[40px] border border-outline-variant text-primary font-body-sm text-body-sm font-medium rounded-lg hover:bg-surface-container-low transition-colors whitespace-nowrap text-center flex items-center justify-center"
              >
                View Investigation Path
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
