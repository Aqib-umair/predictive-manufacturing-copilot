import { RootCauseNode } from '../../types/factory';

export interface RootCauseAnalysisResult {
  investigationTitle: string;
  summary: string;
  causalChain: RootCauseNode[];
  rankedContributors: {
    rank: number;
    factor: string;
    likelihood: number; // percentage, e.g. 46
    evidence: string;
    category: string;
    confidence: number;
  }[];
  transparencyDisclaimer: string;
}

export function generateRootCauseAnalysis(s18CycleTime: number, s18Risk: number): RootCauseAnalysisResult {
  const causalChain: RootCauseNode[] = [
    {
      stationId: 'S31',
      stationName: 'Final Inspection',
      status: 'WATCH',
      role: 'QUALITY EVENT',
      description: '3 consecutive units flagged for door latch binding & closing effort exceeding 35N.',
      contributionPercent: 100,
      metric: 'Closing Force: 38.4N (Limit 35N)',
    },
    {
      stationId: 'S25',
      stationName: 'Alignment Check',
      status: 'WATCH',
      role: 'WATCH',
      description: 'Optical gap scan shows +0.6mm gap deviation along upper B-pillar interface.',
      contributionPercent: 78,
      metric: 'Gap Deviation: +0.6mm',
    },
    {
      stationId: 'S20',
      stationName: 'Torque Staging',
      status: 'PREDICTED',
      role: 'PREDICTED',
      description: 'Secondary torque verification notes fastener tension variability from prior station.',
      contributionPercent: 65,
      metric: 'Angle Drift: +4.2°',
    },
    {
      stationId: 'S18',
      stationName: 'Door Assembly',
      status: 'CRITICAL',
      role: 'LIKELY CONTRIBUTOR',
      description: 'Nutrunner Tool A2 torque variance (+3.2 Nm) and vision alignment latency causing +2.1s cycle drift.',
      contributionPercent: 82,
      metric: `Cycle Time: ${s18CycleTime.toFixed(1)}s (Limit 62s)`,
      isFocus: true,
    },
    {
      stationId: 'S17',
      stationName: 'Hinge Bracket Alignment',
      status: 'PREDICTED',
      role: 'UPSTREAM SOURCE',
      description: 'Hinge bracket datum pin positioning tolerance variance feeding into S18.',
      contributionPercent: 27,
      metric: 'Pin Offset: 0.18mm',
    },
  ];

  const rankedContributors = [
    {
      rank: 1,
      factor: 'Torque Tool A2 Calibration Drift',
      likelihood: 46, // PRD exact 46%
      evidence: 'Nutrunner A2 motor transducer torque dispersion is 3.4x higher than standard deviation threshold.',
      category: 'Tooling & Calibration',
      confidence: 0.89,
    },
    {
      rank: 2,
      factor: 'Upstream Stamped Bracket Tolerance (S17)',
      likelihood: 27, // PRD exact 27%
      evidence: 'S17 hinge datum pin alignment exhibits +0.18mm offset affecting sash fitment ease.',
      category: 'Component Geometry',
      confidence: 0.82,
    },
    {
      rank: 3,
      factor: 'Ambient Thermal Expansion',
      likelihood: 14, // PRD exact 14%
      evidence: 'Cell temperature rose from 23.5°C to 27.4°C during shift peak, slightly expanding aluminum framing.',
      category: 'Environment',
      confidence: 0.74,
    },
    {
      rank: 4,
      factor: 'Operator Shift Transition Adjustment',
      likelihood: 8, // PRD exact 8%
      evidence: 'Manual handling micro-pauses observed during ergonomic sash lift handover.',
      category: 'Human / Workflow',
      confidence: 0.68,
    },
    {
      rank: 5,
      factor: 'Other Residual Tolerance Stacking',
      likelihood: 5, // PRD exact 5%
      evidence: 'Cumulative micro-tolerances across secondary weatherstrip adhesive thickness.',
      category: 'Tolerance Stack',
      confidence: 0.60,
    },
  ];

  return {
    investigationTitle: 'Station 18 Door Assembly — Bottleneck & Quality Drift Investigation',
    summary:
      'Backward causality analysis isolates Station 18 Door Assembly as the primary origin of downstream latch binding at S31, initiated by Tool A2 torque variance coupled with S17 bracket datum offset.',
    causalChain,
    rankedContributors,
    transparencyDisclaimer:
      'Analysis identifies probable contributing factors based on statistical correlation, sensor telemetry, and historical digital twin behavior, not definitive physical causation.',
  };
}
