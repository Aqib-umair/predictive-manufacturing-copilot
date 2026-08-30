import { Recommendation } from '../../types/factory';

export function generateRecommendations(s18CycleTime: number, s18Risk: number): Recommendation[] {
  const recommendations: Recommendation[] = [
    {
      id: 'REC-001',
      title: 'Inspect Torque Tool A2 & Verify Hinge Sash Alignment',
      stationId: 'S18',
      stationName: 'Station 18: Door Assembly',
      category: 'Maintenance',
      urgency: s18Risk >= 75 ? 'CRITICAL' : 'HIGH',
      description:
        'Nutrunner Tool A2 is demonstrating elevated torque variance. Recalibrate transducer and verify mechanical sash clearance to arrest impending cycle-time limit breach.',
      reason:
        'Torque variance is the strongest contributor (46% likelihood) to the predicted slowdown and downstream latch tightness at S31.',
      impact: 'Prevents 15% line speed degradation and avoids an estimated 22-minute buffer blockage.',
      confidence: 0.94,
      primaryAction: 'Dispatch Maintenance',
      secondaryAction: 'View Tool Data',
      status: 'PENDING',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
    {
      id: 'REC-002',
      title: 'Audit Next 5 Completed Units at Final Inspection (S31)',
      stationId: 'S31',
      stationName: 'Station 31: Final Inspection',
      category: 'Quality',
      urgency: 'HIGH',
      description:
        'Conduct physical latch effort and optical gap caliper audit on next 5 incoming vehicles (VH-00412 through VH-00417) to verify door sealing integrity.',
      reason:
        '3 consecutive units have exhibited latch closing resistance >35N, correlating with S18 cycle drift.',
      impact: 'Guarantees zero defective door latches escape to downstream shipping yard.',
      confidence: 0.88,
      primaryAction: 'Inspect Next 5 Units',
      secondaryAction: 'View Quality Logs',
      status: 'PENDING',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
    {
      id: 'REC-003',
      title: 'Temporarily Rebalance Upstream Buffer Allocation (Buffer 17-18)',
      stationId: 'S17',
      stationName: 'Station 17: Hinge Bracket Alignment',
      category: 'Buffer',
      urgency: 'MEDIUM',
      description:
        'Temporarily divert 15% of upstream chassis flow to parallel bypass cell to alleviate buffer accumulation while S18 maintenance is executed.',
      reason:
        'Buffer 17-18 is currently at 95% capacity and will reach hard stop threshold within ~7 vehicles.',
      impact: 'Maintains 91.4% overall line throughput without triggering upstream emergency line stop.',
      confidence: 0.91,
      primaryAction: 'Rebalance Buffer Flow',
      secondaryAction: 'Review Routing',
      status: 'PENDING',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
    {
      id: 'REC-004',
      title: 'Inspect S12 A-Pillar Fastening Inferred Telemetry',
      stationId: 'S12',
      stationName: 'Station 12: A-Pillar Fastening',
      category: 'Process',
      urgency: 'LOW',
      description:
        'Physical torque transducer is offline. Telemetry is currently inferred with 78% confidence. Dispatch technician to reconnect sensor connector.',
      reason:
        'Sensor gap estimation is active; restoring physical sensor will raise telemetry fidelity to 99%.',
      impact: 'Restores direct physical sensor monitoring.',
      confidence: 0.78,
      primaryAction: 'Reconnect Sensor',
      secondaryAction: 'Acknowledge Estimate',
      status: 'PENDING',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ];

  return recommendations;
}
