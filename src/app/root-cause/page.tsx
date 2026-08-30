'use client';

import React from 'react';
import { useSimulation } from '../../context/SimulationContext';
import Link from 'next/link';

export default function RootCausePage() {
  const { rootCauseData, setSelectedStationId, setIsDrawerOpen, executeSupervisorAction } = useSimulation();

  const handleNodeClick = (stationId: string) => {
    setSelectedStationId(stationId);
    setIsDrawerOpen(true);
  };

  return (
    <div className="max-w-[1600px] mx-auto pb-12 w-full">
      {/* Header Section */}
      <div className="flex flex-col gap-1.5 sm:gap-2 mb-4 sm:mb-stack-lg">
        <div className="flex items-center gap-2">
          <span className="font-label-caps text-xs text-secondary font-bold uppercase tracking-wider">
            Diagnostic Intelligence
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-status-predicted/10 text-status-predicted border border-status-predicted/30">
            Backward Path Active
          </span>
        </div>
        <h1 className="font-headline-sm sm:font-headline-lg text-headline-sm sm:text-headline-lg text-primary">
          Root Cause Analysis
        </h1>
        <p className="font-body-md sm:font-body-lg text-body-md sm:text-body-lg text-on-surface-variant">
          Trace likely contributing path backwards from downstream quality symptoms to mechanical origin cells.
        </p>
      </div>

      {/* Workspace Bento Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-gutter">
        {/* Investigation Path (Left Panel - Span 8) */}
        <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl p-3 sm:p-stack-md flex flex-col relative overflow-hidden shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 sm:mb-stack-md pb-2 border-b border-outline-variant gap-1">
            <span className="font-label-caps text-[10px] sm:text-label-caps text-on-surface-variant uppercase tracking-wider font-bold">
              Investigation Path (Quality Event → Source)
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1.5 sm:gap-2 text-xs">
              <span className="material-symbols-outlined text-[16px] text-secondary animate-spin">sync</span>
              Correlation confidence: 91%
            </span>
          </div>

          <div className="flex-1 overflow-y-auto pr-1 sm:pr-2 flex flex-col items-center gap-4 sm:gap-5 py-3 sm:py-4 relative">
            {/* Vertical Connecting Line */}
            <div className="absolute left-6 sm:left-1/2 top-6 bottom-6 w-0.5 bg-outline-variant sm:-translate-x-1/2 z-0"></div>

            {/* Node 1: S31 Quality Event */}
            <div
              onClick={() => handleNodeClick('S31')}
              className="relative z-10 w-full max-w-lg bg-error-container/20 border border-status-critical/40 rounded-xl p-3 sm:p-4 flex items-start sm:items-center gap-3 sm:gap-4 shadow-sm hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-status-critical/10 rounded-full flex items-center justify-center text-status-critical border border-status-critical/30 shrink-0">
                <span className="font-data-mono font-bold text-xs sm:text-sm">S31</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                  <span className="font-label-caps text-[9px] sm:text-[10px] font-bold text-status-critical uppercase tracking-wider">
                    QUALITY EVENT ORIGIN
                  </span>
                  <span className="text-[10px] font-data-mono text-status-critical font-bold bg-white px-1.5 py-0.5 rounded border border-status-critical/30">
                    Closing Force: 38.4N
                  </span>
                </div>
                <div className="font-headline-sm text-headline-sm font-bold text-primary">Final Inspection</div>
                <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                  3 consecutive units flagged for door latch binding & closing effort exceeding 35N spec.
                </p>
              </div>
            </div>

            {/* Node 2: S25 Alignment Check */}
            <div
              onClick={() => handleNodeClick('S25')}
              className="relative z-10 w-full max-w-lg bg-surface-container-lowest border border-outline-variant rounded-xl p-3 sm:p-4 flex items-start sm:items-center gap-3 sm:gap-4 hover:border-secondary transition-all shadow-sm cursor-pointer group"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-surface-container rounded-full flex items-center justify-center text-on-surface-variant group-hover:text-secondary group-hover:bg-secondary-container/20 transition-colors shrink-0">
                <span className="font-data-mono font-bold text-xs sm:text-sm">S25</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                  <span className="font-label-caps text-[9px] sm:text-[10px] font-bold text-status-watch uppercase tracking-wider">
                    DOWNSTREAM INSPECTION
                  </span>
                  <span className="text-[10px] font-data-mono text-on-surface-variant bg-surface-container px-1.5 py-0.5 rounded">
                    Gap: +0.6mm
                  </span>
                </div>
                <div className="font-headline-sm text-headline-sm font-bold text-primary">Alignment Check</div>
                <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                  Optical flushness scanner notes +0.6mm gap deviation along upper B-pillar interface.
                </p>
              </div>
            </div>

            {/* Node 3: S20 Torque Staging */}
            <div
              onClick={() => handleNodeClick('S20')}
              className="relative z-10 w-full max-w-lg bg-surface-container-lowest border border-outline-variant rounded-xl p-3 sm:p-4 flex items-start sm:items-center gap-3 sm:gap-4 hover:border-secondary transition-all shadow-sm cursor-pointer group"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-surface-container rounded-full flex items-center justify-center text-on-surface-variant group-hover:text-secondary group-hover:bg-secondary-container/20 transition-colors shrink-0">
                <span className="font-data-mono font-bold text-xs sm:text-sm">S20</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                  <span className="font-label-caps text-[9px] sm:text-[10px] font-bold text-status-predicted uppercase tracking-wider">
                    INTERMEDIATE VERIFICATION
                  </span>
                  <span className="text-[10px] font-data-mono text-on-surface-variant bg-surface-container px-1.5 py-0.5 rounded">
                    Angle Drift: +4.2°
                  </span>
                </div>
                <div className="font-headline-sm text-headline-sm font-bold text-primary">Torque Staging</div>
                <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                  Secondary torque check notes nutrunner fastener tension dispersion from preceding cell.
                </p>
              </div>
            </div>

            {/* Node 4: S18 LIKELY CONTRIBUTOR (HIGHLIGHTED FOCUS) */}
            <div
              onClick={() => handleNodeClick('S18')}
              className="relative z-10 w-full max-w-xl bg-surface-container-lowest border-2 border-status-predicted rounded-2xl p-3.5 sm:p-5 flex flex-col gap-2.5 sm:gap-3 shadow-lg hover:shadow-xl transition-all cursor-pointer ring-4 ring-status-predicted/20"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-11 h-11 sm:w-14 sm:h-14 bg-status-predicted/10 rounded-full flex items-center justify-center text-status-predicted border border-status-predicted/30 relative shrink-0">
                  <div className="absolute inset-0 bg-status-predicted/15 rounded-full animate-ping opacity-75"></div>
                  <span className="font-data-mono font-bold text-sm sm:text-base">S18</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-0.5 sm:mb-1">
                    <span className="font-label-caps text-[10px] sm:text-xs text-status-predicted font-bold tracking-wider">
                      PRIMARY LIKELY CONTRIBUTOR (82% RISK)
                    </span>
                    <span className="text-[10px] sm:text-xs font-data-mono font-bold bg-status-predicted text-white px-1.5 sm:px-2 py-0.5 rounded">
                      Tool A2 Drift
                    </span>
                  </div>
                  <div className="font-headline-sm sm:font-headline-md text-headline-sm sm:text-headline-md font-bold text-primary">
                    Door Assembly
                  </div>
                </div>
              </div>

              <div className="bg-surface rounded-lg p-2.5 sm:p-3 border border-outline-variant/60 text-xs space-y-1.5">
                <p className="text-primary font-medium leading-relaxed">
                  Nutrunner Tool A2 torque variance (+3.2 Nm) and vision alignment latency causing +2.1s cycle drift.
                </p>
                <div className="flex flex-wrap items-center justify-between text-[11px] font-data-mono text-on-surface-variant pt-1 border-t border-outline-variant/40 gap-1">
                  <span>Cycle Time: 60.4s</span>
                  <span className="text-status-predicted font-bold">Breach in ~7 vehicles</span>
                </div>
              </div>
            </div>

            {/* Node 5: S17 Upstream Source */}
            <div
              onClick={() => handleNodeClick('S17')}
              className="relative z-10 w-full max-w-lg bg-surface-container-lowest border border-outline-variant rounded-xl p-3 sm:p-4 flex items-start sm:items-center gap-3 sm:gap-4 hover:border-secondary transition-all shadow-sm cursor-pointer group"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-surface-container rounded-full flex items-center justify-center text-on-surface-variant group-hover:text-secondary group-hover:bg-secondary-container/20 transition-colors shrink-0">
                <span className="font-data-mono font-bold text-xs sm:text-sm">S17</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                  <span className="font-label-caps text-[9px] sm:text-[10px] font-bold text-secondary uppercase tracking-wider">
                    UPSTREAM FEEDER
                  </span>
                  <span className="text-[10px] font-data-mono text-on-surface-variant bg-surface-container px-1.5 py-0.5 rounded">
                    Pin Offset: 0.18mm
                  </span>
                </div>
                <div className="font-headline-sm text-headline-sm font-bold text-primary">
                  Hinge Bracket Alignment
                </div>
                <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                  Hinge bracket datum pin positioning tolerance variance feeding into S18.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Ranked Root Causes (Right Panel - Span 4) */}
        <div className="lg:col-span-4 flex flex-col gap-3 sm:gap-gutter">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-3 sm:p-stack-md flex-1 shadow-sm flex flex-col">
            <div className="flex justify-between items-center mb-3 sm:mb-4 pb-2 border-b border-outline-variant">
              <h3 className="font-headline-sm text-headline-sm font-bold text-primary">Probable Root Causes</h3>
              <span className="text-xs font-label-caps text-on-surface-variant">Ranked Likelihood</span>
            </div>

            <div className="space-y-3 sm:space-y-4 flex-1">
              {rootCauseData.rankedContributors.map((c) => (
                <div key={c.rank} className="p-2.5 sm:p-3 bg-surface border border-outline-variant/60 rounded-lg space-y-1.5 sm:space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-primary text-white font-bold font-data-mono text-[10px] flex items-center justify-center">
                        {c.rank}
                      </span>
                      <span className="font-bold text-primary">{c.factor}</span>
                    </div>
                    <span className="font-data-mono font-bold text-xs text-status-predicted">{c.likelihood}%</span>
                  </div>

                  <div className="w-full bg-surface-container-high rounded-full h-1.5">
                    <div
                      className="bg-status-predicted h-1.5 rounded-full"
                      style={{ width: `${c.likelihood}%` }}
                    ></div>
                  </div>

                  <p className="text-[11px] text-on-surface-variant leading-relaxed">{c.evidence}</p>

                  <div className="flex justify-between items-center text-[10px] font-data-mono text-outline pt-1">
                    <span>Category: {c.category}</span>
                    <span>Confidence: {Math.round(c.confidence * 100)}%</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Trigger Box */}
            <div className="mt-4 sm:mt-5 pt-3 sm:pt-4 border-t border-outline-variant space-y-2">
              <button
                onClick={() => executeSupervisorAction('REC-001', 'Inspect Torque Tool A2')}
                className="w-full py-2.5 min-h-[44px] bg-status-recommended text-white font-bold text-xs sm:text-sm rounded-lg hover:bg-status-recommended/90 transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-sm">auto_awesome</span>
                <span>Apply Mitigation Recommendation</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-4 sm:mt-6 flex items-center justify-center text-on-surface-variant font-body-sm text-body-sm bg-surface-container-low p-2.5 rounded-lg border border-outline-variant/50 text-center">
        <span className="material-symbols-outlined text-[16px] mr-2 text-secondary shrink-0">info</span>
        <span>{rootCauseData.transparencyDisclaimer}</span>
      </div>
    </div>
  );
}
