'use client';

import React from 'react';
import { useSimulation } from '../../context/SimulationContext';
import Link from 'next/link';

interface StepInfo {
  stepIndex: number;
  title: string;
  badge: string;
  badgeColor: string;
  cycleTime: number;
  riskScore: number;
  breachHorizon: string;
  summary: string;
  details: string[];
  recommendedPage: string;
  pageLabel: string;
}

const DEMO_STEPS: StepInfo[] = [
  {
    stepIndex: 0,
    title: 'Step 1: Normal Production Baseline',
    badge: 'NORMAL (58.0s)',
    badgeColor: 'bg-status-normal/10 text-status-normal border-status-normal/30',
    cycleTime: 58.0,
    riskScore: 6,
    breachHorizon: '>60 vehicles',
    summary: 'Station 18 Door Assembly is operating at target cycle time (58.0s) with low vibration and nominal torque.',
    details: [
      'Line efficiency: 98.2%',
      'All 40 stations operating within nominal boundaries',
      'No bottleneck predicted',
    ],
    recommendedPage: '/',
    pageLabel: 'View Command Center',
  },
  {
    stepIndex: 1,
    title: 'Step 2: Initial Cycle Time Drift',
    badge: 'DRIFT (59.0s)',
    badgeColor: 'bg-status-watch/10 text-status-watch border-status-watch/30',
    cycleTime: 59.0,
    riskScore: 28,
    breachHorizon: '~35 vehicles',
    summary: 'Subtle cycle time increase detected on Station 18 Door Assembly (+1.0s above target).',
    details: [
      'Nutrunner Tool A2 begins showing minor torque variance',
      'Door sash placement takes slightly longer during robotic alignment',
    ],
    recommendedPage: '/line-twin',
    pageLabel: 'View Digital Line Twin',
  },
  {
    stepIndex: 2,
    title: 'Step 3: Continuous Trend Inception',
    badge: 'DRIFT (60.0s)',
    badgeColor: 'bg-status-watch/10 text-status-watch border-status-watch/30',
    cycleTime: 60.0,
    riskScore: 52,
    breachHorizon: '~18 vehicles',
    summary: 'Cycle time progression continues (58s → 59s → 60s). Statistical moving average shifts upward.',
    details: [
      'Consecutive upward trend detected across last 3 vehicles',
      'Buffer 17-18 accumulation rises to 72% capacity',
    ],
    recommendedPage: '/station-intelligence',
    pageLabel: 'View S18 Deep Dive',
  },
  {
    stepIndex: 3,
    title: 'Step 4: Statistical Trend Engine Confirmation',
    badge: 'TREND DETECTED (+0.4s/veh)',
    badgeColor: 'bg-status-predicted/10 text-status-predicted border-status-predicted/30',
    cycleTime: 61.0,
    riskScore: 71,
    breachHorizon: '~10 vehicles',
    summary: 'Linear regression confirms statistically significant upward slope (+0.4s per vehicle, R²=0.98).',
    details: [
      'Intelligence engine classifies trend severity as HIGH',
      'Early warning generated 10 vehicles before physical threshold breach',
    ],
    recommendedPage: '/station-intelligence',
    pageLabel: 'View Trend & Trajectory',
  },
  {
    stepIndex: 4,
    title: 'Step 5: Bottleneck Prediction & Risk Surge',
    badge: 'RISK: 82% (HIGH)',
    badgeColor: 'bg-status-critical/10 text-status-critical border-status-critical/30',
    cycleTime: 62.0,
    riskScore: 82,
    breachHorizon: '~7 vehicles (~6 mins)',
    summary: 'Multi-factor prediction calculates 82% Risk Score and estimates bottleneck breach within ~7 vehicles.',
    details: [
      'Multi-factor weights: 40% Trend + 25% Cycle Deviation + 15% Sensor Anomalies + 10% Upstream + 10% History',
      'Status elevates to CRITICAL on Command Center topology map',
    ],
    recommendedPage: '/',
    pageLabel: 'View Risk Alert in Overview',
  },
  {
    stepIndex: 5,
    title: 'Step 6: Missing Sensor Estimation & Defect Risk',
    badge: 'INFERRED (78% Conf)',
    badgeColor: 'bg-status-inferred/10 text-status-inferred border-status-inferred/30',
    cycleTime: 60.4,
    riskScore: 82,
    breachHorizon: '~7 vehicles',
    summary: 'Station 12 torque transducer is offline. System infers condition with 78% confidence, while Defect Risk rises to 78%.',
    details: [
      'Never presents estimated data as measured sensor data (clearly labeled INFERRED)',
      'Defect intelligence calculates 78% elevated risk for door gap & latch tightness',
    ],
    recommendedPage: '/defect-intelligence',
    pageLabel: 'View Defect Intelligence',
  },
  {
    stepIndex: 6,
    title: 'Step 7: Backward Root Cause Investigation',
    badge: 'ROOT CAUSE: 46% LIKELIHOOD',
    badgeColor: 'bg-status-predicted/10 text-status-predicted border-status-predicted/30',
    cycleTime: 60.4,
    riskScore: 82,
    breachHorizon: '~7 vehicles',
    summary: 'Backward investigation path traces downstream quality check (S31) back to Station 18 Tool A2 calibration drift.',
    details: [
      'Causal chain: S31 Final Inspection → S25 Alignment → S20 Torque Staging → S18 Door Assembly → S17 Hinge Bracket',
      'Ranked top cause: Torque Tool A2 Calibration Drift (46% likelihood)',
    ],
    recommendedPage: '/root-cause',
    pageLabel: 'View Investigation Path',
  },
  {
    stepIndex: 7,
    title: 'Step 8: Recommendation & Human Decision Support',
    badge: 'SYSTEM RECOMMENDS. HUMAN DECIDES.',
    badgeColor: 'bg-status-recommended/10 text-status-recommended border-status-recommended/30',
    cycleTime: 58.2,
    riskScore: 12,
    breachHorizon: '>50 vehicles',
    summary: 'AI generates actionable recommendations. Supervisor clicks "Dispatch Maintenance", resolving the drift and stabilizing the line!',
    details: [
      'Human-in-the-loop: System never controls equipment directly',
      'Action logged to audit trail, S18 cycle time normalizes to 58.2s',
      'Decision-support loop successfully completed!',
    ],
    recommendedPage: '/recommendations',
    pageLabel: 'View Recommendations & Decisions',
  },
];

export const DemoModeModal: React.FC = () => {
  const { isDemoModeOpen, setIsDemoModeOpen, demoStep, setDemoStep, nextDemoStep, prevDemoStep } =
    useSimulation();

  if (!isDemoModeOpen) return null;

  const currentStep = DEMO_STEPS[demoStep] || DEMO_STEPS[0];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-2xl max-w-2xl w-full p-4 sm:p-6 relative overflow-hidden animate-in fade-in zoom-in-95 duration-200 max-h-[92vh] overflow-y-auto">
        {/* Ambient top glow */}
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-status-recommended/15 rounded-full blur-3xl pointer-events-none"></div>

        {/* Modal Header */}
        <div className="flex justify-between items-start mb-3 sm:mb-4 relative z-10 gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-1">
              <span className="px-2 sm:px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold bg-primary text-white uppercase tracking-wider">
                Evaluator Tour
              </span>
              <span className={`px-2 sm:px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold border ${currentStep.badgeColor}`}>
                {currentStep.badge}
              </span>
            </div>
            <h2 className="font-headline-sm sm:font-headline-md text-headline-sm sm:text-headline-md font-bold text-primary">
              {currentStep.title}
            </h2>
          </div>

          <button
            onClick={() => setIsDemoModeOpen(false)}
            aria-label="Close modal"
            className="p-1.5 text-on-surface-variant hover:text-primary rounded-full hover:bg-surface-container transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="grid grid-cols-8 gap-1 sm:gap-1.5 mb-4 sm:mb-5 relative z-10">
          {DEMO_STEPS.map((s, idx) => (
            <button
              key={idx}
              onClick={() => setDemoStep(idx)}
              className={`h-2 sm:h-2.5 rounded-full transition-all min-h-[8px] ${
                idx === demoStep
                  ? 'bg-status-recommended shadow-sm ring-2 ring-status-recommended/30'
                  : idx < demoStep
                  ? 'bg-primary'
                  : 'bg-surface-container-high'
              }`}
              title={`Step ${idx + 1}: ${s.title}`}
              aria-label={`Go to step ${idx + 1}`}
            />
          ))}
        </div>

        {/* Live Metrics Ribbon */}
        <div className="grid grid-cols-1 xs:grid-cols-3 sm:grid-cols-3 gap-2 sm:gap-3 bg-surface-container-low border border-surface-variant rounded-xl p-3 sm:p-3.5 mb-4 sm:mb-5 relative z-10">
          <div>
            <div className="font-label-caps text-[9px] sm:text-[10px] text-on-surface-variant uppercase">S18 Cycle Time</div>
            <div className="font-data-mono text-sm sm:text-base font-bold text-primary">
              {currentStep.cycleTime.toFixed(1)}s{' '}
              <span className="text-[11px] text-status-watch font-normal">
                ({currentStep.cycleTime > 58 ? `+${(currentStep.cycleTime - 58).toFixed(1)}s` : 'Nominal'})
              </span>
            </div>
          </div>

          <div>
            <div className="font-label-caps text-[9px] sm:text-[10px] text-on-surface-variant uppercase">Predicted Risk</div>
            <div
              className={`font-data-mono text-sm sm:text-base font-bold ${
                currentStep.riskScore >= 75
                  ? 'text-status-critical'
                  : currentStep.riskScore >= 40
                  ? 'text-status-predicted'
                  : 'text-status-normal'
              }`}
            >
              {currentStep.riskScore}%
            </div>
          </div>

          <div>
            <div className="font-label-caps text-[9px] sm:text-[10px] text-on-surface-variant uppercase">Breach Horizon</div>
            <div className="font-data-mono text-sm sm:text-base font-bold text-primary">{currentStep.breachHorizon}</div>
          </div>
        </div>

        {/* Step Explanation */}
        <div className="space-y-2.5 sm:space-y-3 mb-5 sm:mb-6 relative z-10">
          <p className="font-body-sm sm:font-body-md text-body-sm sm:text-body-md text-primary font-medium leading-relaxed">
            {currentStep.summary}
          </p>

          <ul className="space-y-1.5">
            {currentStep.details.map((detail, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs sm:text-body-sm text-on-surface-variant leading-relaxed">
                <span className="material-symbols-outlined text-[16px] text-status-recommended shrink-0 mt-0.5">
                  check_circle
                </span>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions & Navigation Footer */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between pt-3 sm:pt-4 border-t border-outline-variant relative z-10 gap-2 sm:gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={prevDemoStep}
              disabled={demoStep === 0}
              className="flex-1 sm:flex-initial px-3 sm:px-3.5 py-2 min-h-[40px] rounded-lg border border-outline-variant text-xs sm:text-sm font-medium hover:bg-surface-container disabled:opacity-40 transition-colors text-center"
            >
              Previous
            </button>

            <button
              onClick={nextDemoStep}
              disabled={demoStep === DEMO_STEPS.length - 1}
              className="flex-1 sm:flex-initial px-3 sm:px-4 py-2 min-h-[40px] rounded-lg bg-primary text-white text-xs sm:text-sm font-bold hover:bg-slate-deep disabled:opacity-40 transition-colors flex items-center justify-center gap-1"
            >
              <span>Next Stage</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>

          <Link
            href={currentStep.recommendedPage}
            onClick={() => setIsDemoModeOpen(false)}
            className="w-full sm:w-auto px-4 py-2 min-h-[40px] rounded-lg bg-status-recommended text-white text-xs sm:text-sm font-bold hover:bg-status-recommended/90 transition-colors flex items-center justify-center gap-1 shadow-sm"
          >
            <span>{currentStep.pageLabel}</span>
            <span className="material-symbols-outlined text-sm">open_in_new</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
