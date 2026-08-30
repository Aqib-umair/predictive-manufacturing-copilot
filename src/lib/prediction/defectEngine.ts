export interface DefectRiskAnalysis {
  overallDefectRisk: number; // e.g. 78%
  riskLevel: 'LOW' | 'MODERATE' | 'ELEVATED' | 'CRITICAL';
  topFailureModes: {
    name: string;
    percentage: number;
    count: number;
    trend: 'UP' | 'DOWN' | 'STABLE';
    primaryStation: string;
    color: string;
  }[];
  stationRankings: {
    stationId: string;
    stationName: string;
    riskScore: number;
    defectRate: string;
    status: 'CRITICAL' | 'PREDICTED' | 'WATCH' | 'NORMAL';
  }[];
  correlations: {
    signalA: string;
    signalB: string;
    coefficient: number;
    impactDescription: string;
  }[];
}

export function calculateDefectIntelligence(s18Risk: number, s18CycleTime: number): DefectRiskAnalysis {
  const overallRisk = Math.min(95, Math.max(25, Math.round(s18Risk * 0.95)));
  let riskLevel: 'LOW' | 'MODERATE' | 'ELEVATED' | 'CRITICAL' = 'MODERATE';

  if (overallRisk >= 75) riskLevel = 'ELEVATED';
  if (overallRisk >= 85) riskLevel = 'CRITICAL';
  if (overallRisk < 50) riskLevel = 'LOW';

  return {
    overallDefectRisk: overallRisk,
    riskLevel,
    topFailureModes: [
      {
        name: 'Door Gap & Flush Alignment Offset',
        percentage: 42,
        count: 14,
        trend: 'UP',
        primaryStation: 'S18 Door Assembly',
        color: '#E11D48',
      },
      {
        name: 'Hinge Fastener Under-Torque (<40Nm)',
        percentage: 31,
        count: 9,
        trend: 'UP',
        primaryStation: 'S18 Door Assembly',
        color: '#F97316',
      },
      {
        name: 'PVC Seam Bead Incomplete',
        percentage: 15,
        count: 5,
        trend: 'STABLE',
        primaryStation: 'S23 Underbody Sealer',
        color: '#F59E0B',
      },
      {
        name: 'B-Pillar Weld Spatter',
        percentage: 12,
        count: 4,
        trend: 'DOWN',
        primaryStation: 'S14 B-Pillar Reinforcement',
        color: '#6366F1',
      },
    ],
    stationRankings: [
      { stationId: 'S18', stationName: 'Door Assembly', riskScore: s18Risk, defectRate: '3.8%', status: 'CRITICAL' },
      { stationId: 'S31', stationName: 'Final Inspection', riskScore: 68, defectRate: '2.4%', status: 'WATCH' },
      { stationId: 'S23', stationName: 'Underbody Sealer', riskScore: 42, defectRate: '1.7%', status: 'WATCH' },
      { stationId: 'S25', stationName: 'Alignment Check', riskScore: 32, defectRate: '1.1%', status: 'WATCH' },
      { stationId: 'S12', stationName: 'A-Pillar Fastening', riskScore: 24, defectRate: '0.8%', status: 'WATCH' },
      { stationId: 'S02', stationName: 'Blanking Press', riskScore: 6, defectRate: '0.1%', status: 'NORMAL' },
    ],
    correlations: [
      {
        signalA: 'S18 Torque Tool A2 Variance',
        signalB: 'S31 Door Latch Opening Force',
        coefficient: 0.84,
        impactDescription: 'High statistical correlation between Tool A2 torque instability and latch binding at final inspection.',
      },
      {
        signalA: 'S18 Cycle Time Drift',
        signalB: 'S25 Flushness Margin Error',
        coefficient: 0.79,
        impactDescription: 'Cycle time inflation reflects manual operator adjustment to compensate for door sash alignment resistance.',
      },
    ],
  };
}
