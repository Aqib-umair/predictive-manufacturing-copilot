'use client';

import React from 'react';
import { useSimulation } from '../../context/SimulationContext';
import Link from 'next/link';

export default function DefectIntelligencePage() {
  const { defectData, setSelectedStationId, setIsDrawerOpen } = useSimulation();

  const handleStationClick = (stationId: string) => {
    setSelectedStationId(stationId);
    setIsDrawerOpen(true);
  };

  return (
    <div className="max-w-[1440px] mx-auto pb-12 w-full">
      {/* Page Header */}
      <div className="flex flex-col gap-2 sm:gap-stack-sm md:flex-row md:items-end justify-between mb-4 sm:mb-stack-lg">
        <div>
          <h1 className="font-headline-sm sm:font-headline-lg text-headline-sm sm:text-headline-lg text-primary">
            Defect Intelligence
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
            Understand emerging quality risks and multi-signal failure correlations before physical defects escape.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0">
          <span className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-surface-container-lowest border border-outline-variant rounded-full font-label-caps text-[10px] sm:text-label-caps text-on-surface shadow-sm">
            <span className="w-2 h-2 rounded-full bg-status-predicted animate-pulse"></span>
            PREDICTIVE MODEL ACTIVE
          </span>
          <span className="font-body-sm text-body-sm text-outline text-[11px]">Updated: Just now</span>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-gutter mb-4 sm:mb-stack-lg">
        {/* Main Risk Score Hero (Span 4) */}
        <div className="col-span-1 md:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-3 sm:p-stack-md flex flex-col hover:border-primary transition-colors shadow-sm">
          <div className="flex justify-between items-start mb-auto">
            <h3 className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-bold">
              Overall Defect Risk
            </h3>
            <span className="material-symbols-outlined text-status-critical" style={{ fontVariationSettings: "'FILL' 1" }}>
              warning
            </span>
          </div>

          <div className="flex flex-col items-center justify-center py-4 sm:py-stack-lg">
            <div className="relative flex items-center justify-center">
              {/* Circular Gauge */}
              <svg className="w-28 h-28 sm:w-36 sm:h-36 transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#f2f4f6" strokeWidth="8"></circle>
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#E11D48"
                  strokeWidth="8"
                  strokeDasharray="264"
                  strokeDashoffset={264 - (264 * defectData.overallDefectRisk) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                ></circle>
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="font-headline-md sm:font-headline-lg text-headline-md sm:text-headline-lg text-status-critical font-bold">
                  {defectData.overallDefectRisk}%
                </span>
                <span className="font-label-caps text-[9px] sm:text-[10px] text-status-critical mt-0.5 bg-error-container/60 px-2 py-0.5 rounded font-bold">
                  {defectData.riskLevel}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-auto bg-surface-container-low border border-outline-variant/60 rounded-lg p-2.5 sm:p-3 flex items-start gap-2 sm:gap-2.5">
            <span className="material-symbols-outlined text-status-inferred text-[18px] sm:text-[20px] mt-0.5 shrink-0">insights</span>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Elevated probability concentrated around Station 18 door sash fitment & downstream Station 31 latch
              retention.
            </p>
          </div>
        </div>

        {/* Failure Modes Breakdown (Span 8) */}
        <div className="col-span-1 md:col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl p-3 sm:p-stack-md flex flex-col hover:border-primary transition-colors shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 sm:mb-4 pb-2 border-b border-outline-variant gap-1">
            <h3 className="font-headline-sm text-headline-sm font-bold text-primary">
              Predicted Failure Modes by Category
            </h3>
            <span className="text-xs text-on-surface-variant font-data-mono">Active Horizon: 50 Units</span>
          </div>

          <div className="space-y-3.5 sm:space-y-4 flex-1">
            {defectData.topFailureModes.map((mode, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-primary">{mode.name}</span>
                  <div className="flex items-center gap-2 font-data-mono">
                    <span className="text-on-surface-variant">
                      {mode.count} units ({mode.percentage}%)
                    </span>
                    <span className="text-[10px] font-bold text-status-critical">{mode.trend}</span>
                  </div>
                </div>
                <div className="w-full bg-surface-container-high rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all duration-500"
                    style={{ width: `${mode.percentage}%`, backgroundColor: mode.color }}
                  ></div>
                </div>
                <span className="text-[10px] text-on-surface-variant block font-data-mono">
                  Primary Origin: {mode.primaryStation}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Station Risk Rankings & AI Signal Correlation */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-gutter">
        {/* Station Risk Table (Span 6) */}
        <div className="col-span-1 md:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-xl p-3 sm:p-stack-md shadow-sm">
          <div className="flex justify-between items-center mb-3 sm:mb-4 pb-2 border-b border-outline-variant">
            <h3 className="font-headline-sm text-headline-sm font-bold text-primary">Station Defect Risk Rankings</h3>
            <span className="text-xs text-on-surface-variant font-label-caps">Sorted by Severity</span>
          </div>

          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-xs min-w-[340px]">
              <thead>
                <tr className="text-left font-label-caps text-on-surface-variant uppercase border-b border-outline-variant/50">
                  <th className="pb-2">Station</th>
                  <th className="pb-2">Risk Score</th>
                  <th className="pb-2">Est. Defect Rate</th>
                  <th className="pb-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                {defectData.stationRankings.map((st) => (
                  <tr
                    key={st.stationId}
                    onClick={() => handleStationClick(st.stationId)}
                    className="hover:bg-surface cursor-pointer transition-colors"
                  >
                    <td className="py-2.5 font-bold text-primary flex items-center gap-1.5">
                      <span className="font-data-mono bg-surface-container px-1.5 py-0.5 rounded text-[10px]">
                        {st.stationId}
                      </span>
                      <span className="truncate max-w-[120px] sm:max-w-none">{st.stationName}</span>
                    </td>
                    <td className="py-2.5 font-data-mono font-bold text-status-critical">{st.riskScore}%</td>
                    <td className="py-2.5 font-data-mono text-on-surface-variant">{st.defectRate}</td>
                    <td className="py-2.5 text-right">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          st.status === 'CRITICAL'
                            ? 'bg-status-critical text-white'
                            : st.status === 'WATCH'
                            ? 'bg-status-watch text-white'
                            : 'bg-status-normal/10 text-status-normal'
                        }`}
                      >
                        {st.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Defect Correlation Matrix (Span 6) */}
        <div className="col-span-1 md:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-xl p-3 sm:p-stack-md shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-3 sm:mb-4 pb-2 border-b border-outline-variant">
            <h3 className="font-headline-sm text-headline-sm font-bold text-primary">Cross-Station Correlation Matrix</h3>
            <span className="text-xs text-secondary font-bold flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">auto_awesome</span> AI Signal Match
            </span>
          </div>

          <div className="space-y-3 sm:space-y-3.5 flex-1">
            {defectData.correlations.map((corr, idx) => (
              <div key={idx} className="p-2.5 sm:p-3 bg-surface border border-outline-variant/60 rounded-lg space-y-1.5">
                <div className="flex items-center justify-between text-xs flex-wrap gap-1">
                  <div className="flex items-center gap-1.5 sm:gap-2 font-bold text-primary">
                    <span className="text-secondary">{corr.signalA}</span>
                    <span className="material-symbols-outlined text-sm text-on-surface-variant">sync_alt</span>
                    <span className="text-status-critical">{corr.signalB}</span>
                  </div>
                  <span className="font-data-mono font-bold text-xs bg-secondary-container/10 text-secondary px-2 py-0.5 rounded border border-secondary/20 shrink-0">
                    r = {corr.coefficient}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">{corr.impactDescription}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 sm:mt-4 pt-3 border-t border-outline-variant flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <span className="text-xs text-on-surface-variant">Need root cause investigation?</span>
            <Link
              href="/root-cause"
              className="text-xs font-bold text-secondary hover:underline flex items-center gap-1 min-h-[36px]"
            >
              <span>Launch Root Cause Tracer</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
