'use client';

import React, { useState } from 'react';
import { useSimulation } from '../../context/SimulationContext';

export default function RecommendationsPage() {
  const { state, executeSupervisorAction } = useSimulation();
  const [filterCategory, setFilterCategory] = useState<string>('ALL');

  const filteredRecs = state.activeRecommendations.filter(
    (r) => filterCategory === 'ALL' || r.category === filterCategory
  );

  return (
    <div className="max-w-[1600px] mx-auto pb-12 w-full">
      {/* Principle Banner from PRD */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl p-4 sm:p-6 mb-4 sm:mb-stack-lg shadow-lg border border-slate-700 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-full bg-status-recommended/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-status-recommended animate-pulse"></span>
            <span className="font-label-caps text-xs text-status-recommended font-bold tracking-widest uppercase">
              Core Operating Principle
            </span>
          </div>

          <h2 className="font-headline-sm sm:font-headline-md text-headline-sm sm:text-headline-md font-bold tracking-tight mb-2">
            SYSTEM RECOMMENDS. HUMAN DECIDES.
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3 sm:mb-4">
            DigitalTwin.ai detects subtle micro-drifts, predicts impending bottlenecks, and generates ranked mitigations.
            The supervisor maintains full authority over operational decisions—the system never automatically modifies
            physical line control.
          </p>

          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-[11px] sm:text-xs font-data-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm text-status-normal">verified</span>
              Human-in-the-loop Active
            </span>
            <span>•</span>
            <span>Supervisor: J. Doe (Line Manager)</span>
          </div>
        </div>
      </div>

      {/* Page Header & Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div>
          <h1 className="font-headline-sm sm:font-headline-lg text-headline-sm sm:text-headline-lg text-primary">
            Predictive Action Recommendations
          </h1>
          <p className="font-body-sm sm:font-body-md text-body-sm sm:text-body-md text-on-surface-variant">
            Actionable interventions prioritized by bottleneck risk mitigation and quality assurance impact.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 sm:gap-2 bg-surface-container-lowest p-1 rounded-lg border border-outline-variant/60">
          {['ALL', 'Maintenance', 'Quality', 'Buffer', 'Process'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-2.5 sm:px-3 py-1 min-h-[36px] rounded text-xs font-semibold transition-colors ${
                filterCategory === cat ? 'bg-primary text-white' : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid: Recommendations List & Decision Trail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-gutter">
        {/* Active Recommendations (Span 8) */}
        <div className="lg:col-span-8 space-y-3 sm:space-y-4">
          {filteredRecs.map((rec) => {
            const isCritical = rec.urgency === 'CRITICAL';
            const isExecuted = rec.status === 'EXECUTED';

            return (
              <div
                key={rec.id}
                className={`bg-surface-container-lowest border rounded-xl p-3.5 sm:p-5 shadow-sm transition-all duration-200 ${
                  isExecuted
                    ? 'border-status-normal/40 bg-emerald-50/10 opacity-90'
                    : isCritical
                    ? 'border-status-critical/60 shadow-md ring-2 ring-status-critical/10'
                    : 'border-outline-variant/70 hover:border-primary'
                }`}
              >
                {/* Header info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2 sm:mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-data-mono font-bold text-xs bg-surface-container px-2 py-0.5 rounded text-primary">
                      {rec.id}
                    </span>
                    <span className="font-data-mono font-bold text-xs text-secondary">{rec.stationName}</span>
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                        rec.urgency === 'CRITICAL'
                          ? 'bg-status-critical text-white'
                          : rec.urgency === 'HIGH'
                          ? 'bg-status-predicted text-white'
                          : 'bg-status-watch text-white'
                      }`}
                    >
                      {rec.urgency}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-data-mono text-[11px] sm:text-xs text-on-surface-variant">
                    <span className="px-2 py-0.5 rounded bg-status-recommended/10 text-status-recommended font-bold border border-status-recommended/20">
                      {Math.round(rec.confidence * 100)}% Confidence
                    </span>
                    <span>{rec.timestamp}</span>
                  </div>
                </div>

                {/* Title & Description */}
                <h3 className="font-headline-sm text-headline-sm font-bold text-primary mb-1.5 sm:mb-2">{rec.title}</h3>
                <p className="text-xs text-primary font-medium mb-3 leading-relaxed">{rec.description}</p>

                {/* Reason & Impact Box */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 bg-surface rounded-lg p-3 text-xs border border-outline-variant/50 mb-3 sm:mb-4 font-sans">
                  <div>
                    <span className="font-label-caps text-[10px] text-on-surface-variant uppercase block mb-0.5 font-bold">
                      Diagnostic Reason:
                    </span>
                    <p className="text-on-surface-variant leading-relaxed">{rec.reason}</p>
                  </div>
                  <div>
                    <span className="font-label-caps text-[10px] text-on-surface-variant uppercase block mb-0.5 font-bold">
                      Expected Impact:
                    </span>
                    <p className="text-on-surface-variant leading-relaxed">{rec.impact}</p>
                  </div>
                </div>

                {/* Actions Bar */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-3 border-t border-outline-variant/40">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-on-surface-variant font-medium">Supervisor Decision:</span>
                    {isExecuted && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-status-normal">
                        <span className="material-symbols-outlined text-sm">check_circle</span>
                        Dispatched & Logged
                      </span>
                    )}
                  </div>

                  {!isExecuted ? (
                    <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto">
                      <button
                        onClick={() => executeSupervisorAction(rec.id, 'Dismissed by Supervisor')}
                        className="flex-1 sm:flex-initial px-3 py-2 min-h-[44px] border border-outline-variant rounded-lg text-xs font-medium text-on-surface-variant hover:bg-surface-container transition-colors text-center"
                      >
                        Dismiss
                      </button>

                      <button
                        onClick={() => executeSupervisorAction(rec.id, 'Acknowledge & Monitor')}
                        className="flex-1 sm:flex-initial px-3.5 py-2 min-h-[44px] border border-primary text-primary rounded-lg text-xs font-bold hover:bg-surface-container transition-colors text-center"
                      >
                        Acknowledge
                      </button>

                      <button
                        onClick={() => executeSupervisorAction(rec.id, rec.primaryAction)}
                        className="w-full sm:w-auto px-4 py-2 min-h-[44px] bg-status-recommended text-white rounded-lg text-xs font-bold hover:bg-status-recommended/90 transition-colors shadow-sm flex items-center justify-center gap-1"
                      >
                        <span className="material-symbols-outlined text-sm">play_arrow</span>
                        <span>{rec.primaryAction}</span>
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs text-on-surface-variant font-data-mono">
                      Status: Executed • Line Stabilized
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Supervisor Decision Audit Log (Span 4) */}
        <div className="lg:col-span-4 flex flex-col gap-3 sm:gap-gutter">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-3 sm:p-stack-md flex-1 shadow-sm flex flex-col">
            <div className="flex justify-between items-center mb-3 sm:mb-4 pb-2 border-b border-outline-variant">
              <h3 className="font-headline-sm text-headline-sm font-bold text-primary">Supervisor Decision Trail</h3>
              <span className="text-xs font-data-mono text-on-surface-variant">Immutable Audit</span>
            </div>

            <div className="space-y-3 sm:space-y-3.5 flex-1 overflow-y-auto max-h-[400px] lg:max-h-none">
              {state.decisionHistory.map((dec) => (
                <div key={dec.id} className="p-3 bg-surface border border-outline-variant/60 rounded-lg space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-data-mono font-bold text-primary">{dec.id}</span>
                    <span className="font-data-mono text-on-surface-variant text-[11px]">{dec.timestamp}</span>
                  </div>
                  <div className="font-bold text-xs text-secondary">{dec.action}</div>
                  <p className="text-xs text-on-surface-variant">{dec.resultMessage}</p>
                  <div className="flex justify-between items-center pt-1 text-[10px] font-data-mono text-outline">
                    <span>Supervisor: {dec.supervisor}</span>
                    <span className="text-status-normal font-bold">● {dec.statusAfter}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 sm:mt-4 pt-3 border-t border-outline-variant text-[11px] text-on-surface-variant flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-secondary shrink-0">verified_user</span>
              <span>All human supervisor actions are timestamped and linked to batch IDs.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
