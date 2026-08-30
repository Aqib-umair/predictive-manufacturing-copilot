'use client';

import React from 'react';
import { useSimulation } from '../../context/SimulationContext';
import { ScenarioId } from '../../types/factory';

interface ScenarioDef {
  id: ScenarioId;
  name: string;
  desc: string;
  icon: string;
  iconColor: string;
}

const SCENARIOS: ScenarioDef[] = [
  {
    id: 'normal',
    name: 'Normal Production',
    desc: 'Baseline operating conditions (58.0s cycle time, low risk)',
    icon: 'play_circle',
    iconColor: 'text-status-normal',
  },
  {
    id: 's18_slowdown',
    name: 'Station 18 Slowdown',
    desc: 'Simulate 58s → 62s drift (82% risk surge, breach in ~7 veh)',
    icon: 'speed',
    iconColor: 'text-status-watch',
  },
  {
    id: 'sensor_failure',
    name: 'Sensor Failure',
    desc: 'Simulate telemetry loss at S12 Cell B (78% inferred confidence)',
    icon: 'sensors_off',
    iconColor: 'text-status-critical',
  },
  {
    id: 'defect_propagation',
    name: 'Defect Propagation',
    desc: 'Trace downstream quality impact to S25 and S31 latch checks',
    icon: 'bug_report',
    iconColor: 'text-status-predicted',
  },
  {
    id: 'cascading',
    name: 'Cascading Bottlenecks',
    desc: 'Stress test multi-station accumulation across Zones B & C',
    icon: 'emergency',
    iconColor: 'text-status-critical',
  },
];

export default function SimulationControlPage() {
  const {
    state,
    setScenario,
    setSpeed,
    togglePlay,
    resetSimulation,
    stepVehicle,
    setS18CycleTime,
    executeSupervisorAction,
    setIsDemoModeOpen,
  } = useSimulation();

  const s18 = state.stations.find((s) => s.id === 'S18') || state.stations[0];

  return (
    <div className="max-w-[1440px] mx-auto pb-12">
      {/* Page Header */}
      <div className="mb-stack-lg flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-primary mb-1">Simulation Control Center</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Explore and stress-test DigitalTwin.ai response scenarios in real time.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-status-watch/10 text-status-watch px-3 py-1 rounded-full border border-status-watch/30">
          <span className="material-symbols-outlined text-sm">warning</span>
          <span className="font-label-caps text-label-caps uppercase font-bold">Simulated Environment</span>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-gutter">
        {/* Scenario Triggers (Left Column - Span 4) */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-stack-md">
          <div className="flex justify-between items-center mb-1">
            <h2 className="font-headline-md text-headline-md text-primary font-bold">Scenarios</h2>
            <button
              onClick={() => setIsDemoModeOpen(true)}
              className="text-xs font-bold text-status-recommended hover:underline flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-sm">play_circle</span>
              <span>Demo Tour</span>
            </button>
          </div>

          {SCENARIOS.map((sc) => {
            const isActive = state.currentScenario === sc.id;

            return (
              <button
                key={sc.id}
                onClick={() => setScenario(sc.id)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-200 flex items-center justify-between group relative overflow-hidden ${
                  isActive
                    ? 'bg-surface-container-lowest border-2 border-primary shadow-md'
                    : 'bg-surface-container-lowest border border-outline-variant hover:border-primary'
                }`}
              >
                {isActive && <div className="absolute top-0 left-0 w-1.5 h-full bg-primary"></div>}

                <div className="flex items-center gap-3">
                  <span className={`material-symbols-outlined ${sc.iconColor}`}>{sc.icon}</span>
                  <div>
                    <div className="font-body-md text-body-md font-bold text-primary">{sc.name}</div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant line-clamp-1">{sc.desc}</div>
                  </div>
                </div>

                <span
                  className={`font-label-caps text-label-caps py-1 px-2.5 rounded font-bold ${
                    isActive ? 'text-white bg-primary' : 'text-primary bg-surface-container group-hover:bg-primary group-hover:text-white'
                  }`}
                >
                  {isActive ? 'Active' : 'Run'}
                </span>
              </button>
            );
          })}

          {/* Reset Simulation button */}
          <button
            onClick={resetSimulation}
            className="w-full mt-2 bg-surface-container border border-outline-variant p-3 rounded-lg hover:bg-surface-container-high transition-colors text-center font-body-md text-body-md font-semibold text-on-surface-variant flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined">restart_alt</span>
            <span>Reset Simulation to Baseline</span>
          </button>
        </div>

        {/* Active Scenario Panel (Right Column - Span 8) */}
        <div className="col-span-12 lg:col-span-8">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm h-full flex flex-col">
            {/* Active Header */}
            <div className="flex justify-between items-start mb-6 border-b border-outline-variant pb-4">
              <div>
                <h3 className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-1 font-bold">
                  Current Scenario
                </h3>
                <div className="font-headline-md text-headline-md text-primary flex items-center gap-2 font-bold">
                  <span>{SCENARIOS.find((s) => s.id === state.currentScenario)?.name}</span>
                  <span className="material-symbols-outlined text-status-watch">warning</span>
                </div>
              </div>
              <div className="text-right">
                <div className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-1 font-bold">
                  Simulation Clock
                </div>
                <div className="font-data-mono text-data-mono text-primary bg-surface-container px-2.5 py-1 rounded font-bold">
                  T+00:
                  {Math.floor(state.simulationTimeSeconds / 60)
                    .toString()
                    .padStart(2, '0')}
                  :00
                </div>
              </div>
            </div>

            {/* LIVE EVALUATOR INTERACTIVE DATA INJECTOR */}
            <div className="bg-surface-container-low border border-outline-variant/80 rounded-xl p-4 mb-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-label-caps text-xs text-primary font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base text-secondary">tune</span>
                  Interactive Station 18 Cycle Time Controller
                </span>
                <span className="font-data-mono text-xs font-bold text-secondary">
                  Current: {s18.currentCycleTime.toFixed(1)}s (Limit 62s)
                </span>
              </div>

              {/* Slider */}
              <div className="space-y-1.5">
                <input
                  type="range"
                  min="56.0"
                  max="66.0"
                  step="0.2"
                  value={s18.currentCycleTime}
                  onChange={(e) => setS18CycleTime(parseFloat(e.target.value))}
                  className="w-full h-2 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-secondary"
                />
                <div className="flex justify-between text-[10px] font-data-mono text-on-surface-variant">
                  <span>56.0s (Fast)</span>
                  <span>58.0s (Target Baseline)</span>
                  <span className="text-status-critical font-bold">62.0s (Threshold Breach)</span>
                  <span>66.0s (Bottleneck)</span>
                </div>
              </div>

              {/* Quick Sequence Buttons from PRD: 58 -> 59 -> 60 -> 61 -> 62 */}
              <div className="flex items-center gap-2 pt-1">
                <span className="text-[11px] text-on-surface-variant font-medium">PRD Demo Sequence:</span>
                {[58.0, 59.0, 60.0, 61.0, 62.0].map((t) => (
                  <button
                    key={t}
                    onClick={() => setS18CycleTime(t)}
                    className={`px-2.5 py-1 rounded text-xs font-data-mono font-bold transition-all ${
                      Math.abs(s18.currentCycleTime - t) < 0.1
                        ? 'bg-primary text-white scale-105 shadow-sm'
                        : 'bg-white border border-outline-variant hover:border-primary text-primary'
                    }`}
                  >
                    {t.toFixed(0)}s
                  </button>
                ))}
              </div>
            </div>

            {/* Playback Controls & Speed */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {/* Playback */}
              <div className="p-3 bg-surface rounded-lg border border-outline-variant/60 flex items-center justify-between">
                <span className="text-xs font-bold text-primary">Simulation Engine:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={togglePlay}
                    className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1 ${
                      state.isRunning ? 'bg-status-watch text-white' : 'bg-status-normal text-white'
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">{state.isRunning ? 'pause' : 'play_arrow'}</span>
                    <span>{state.isRunning ? 'Pause' : 'Resume'}</span>
                  </button>
                  <button
                    onClick={stepVehicle}
                    className="px-2.5 py-1 bg-white border border-outline-variant rounded-lg text-xs font-bold text-primary hover:bg-surface-container"
                    title="Advance by 1 vehicle"
                  >
                    +1 Veh
                  </button>
                </div>
              </div>

              {/* Speed Buttons */}
              <div className="p-3 bg-surface rounded-lg border border-outline-variant/60 flex items-center justify-between">
                <span className="text-xs font-bold text-primary">Clock Speed:</span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 5, 10].map((sp) => (
                    <button
                      key={sp}
                      onClick={() => setSpeed(sp)}
                      className={`px-2 py-0.5 rounded text-xs font-data-mono font-bold ${
                        state.speed === sp
                          ? 'bg-primary text-white'
                          : 'bg-white border border-outline-variant text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      {sp}x
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* What Changed & Impact Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {/* What Changed */}
              <div>
                <h4 className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-2 font-bold">
                  What Changed
                </h4>
                <div className="bg-surface border border-outline-variant rounded p-3 font-data-mono text-data-mono text-xs">
                  <div className="text-on-surface-variant">Station 18 Cycle Time:</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-status-normal line-through">58.0s</span>
                    <span className="material-symbols-outlined text-sm">arrow_right_alt</span>
                    <span
                      className={`font-bold ${
                        s18.currentCycleTime > 61 ? 'text-status-critical' : 'text-status-watch'
                      }`}
                    >
                      {s18.currentCycleTime.toFixed(1)}s
                    </span>
                    <span className="text-status-watch bg-status-watch/10 px-1 rounded ml-auto">
                      (+{Math.round(((s18.currentCycleTime - 58.0) / 58.0) * 100)}%)
                    </span>
                  </div>
                </div>
              </div>

              {/* Current State */}
              <div>
                <h4 className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-2 font-bold">
                  Current State Impact
                </h4>
                <div className="bg-surface border border-outline-variant rounded p-3 font-data-mono text-data-mono text-xs flex flex-col gap-2">
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Line Efficiency:</span>
                    <span className={state.lineEfficiency < 90 ? 'text-status-critical font-bold' : 'text-status-watch font-bold'}>
                      {state.lineEfficiency.toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Buffer 17-18:</span>
                    <span className="text-status-predicted font-bold">{s18.bufferCapacityPercent}% Cap (Rising)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Risk & Prediction */}
            <div className="mb-6">
              <h4 className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-2 font-bold">
                Risk & Prediction Engine Output
              </h4>
              <div className="border border-status-critical/30 bg-status-critical/5 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-status-critical mt-1">trending_down</span>
                  <div>
                    <div className="font-body-md text-body-md font-bold text-status-critical mb-1">
                      Imminent Line Stoppage Predicted (Risk: {s18.riskScore}%)
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                      At current cycle time drift rate (+{s18.trendSlope.toFixed(2)}s/veh), Buffer 17-18 will cross
                      critical threshold in approximately {s18.predictedBreachVehicles} vehicles, creating upstream
                      blockage.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommendation in Simulation */}
            <div className="mt-auto">
              <h4 className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-2 font-bold">
                AI Recommendation Response
              </h4>
              <div className="border border-status-recommended rounded-xl p-4 bg-surface shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <div className="font-body-md text-body-md font-bold text-primary">
                    Rebalance Buffer Allocation & Dispatch Maintenance
                  </div>
                  <span className="font-label-caps text-label-caps bg-status-recommended/10 text-status-recommended px-2 py-0.5 rounded font-bold">
                    Confidence: 94%
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                  Temporarily route 15% of upstream flow to parallel Station 19 to alleviate bottleneck and maintain
                  overall line throughput while maintenance investigates Station 18.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => executeSupervisorAction('REC-001', 'Execute in Simulation')}
                    className="bg-primary text-white font-body-md text-body-md px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-slate-deep transition-colors text-xs font-bold"
                  >
                    <span className="material-symbols-outlined text-sm">play_arrow</span>
                    <span>Execute in Simulation</span>
                  </button>
                  <button
                    onClick={resetSimulation}
                    className="border border-outline font-body-md text-body-md text-primary px-4 py-2 rounded-lg hover:bg-surface-container transition-colors text-xs font-semibold"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
