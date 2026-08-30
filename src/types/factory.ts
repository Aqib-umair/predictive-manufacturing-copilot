export type StationStatus = 'NORMAL' | 'WATCH' | 'PREDICTED' | 'CRITICAL';

export type ZoneType =
  | 'Zone A - Stamping & Underbody'
  | 'Zone B - Body & Closures'
  | 'Zone C - Paint & Sealing'
  | 'Zone D - Final Trim & Quality';

export interface Station {
  id: string; // e.g. 'S01', 'S18'
  codeNumber: number; // 1 to 40
  name: string; // e.g. 'Door Assembly'
  fullName: string; // e.g. 'Station 18: Door Assembly'
  zone: ZoneType;
  status: StationStatus;
  currentCycleTime: number; // in seconds, e.g. 60.4
  targetCycleTime: number; // in seconds, e.g. 58.3
  cycleTimeLimit: number; // in seconds, e.g. 62.0
  trend: 'STABLE' | 'INCREASING' | 'DECREASING' | 'ABNORMAL';
  trendSlope: number; // seconds per vehicle, e.g. +0.4
  riskScore: number; // percentage 0-100, e.g. 82
  predictedBreachVehicles: number; // e.g. 7
  predictedBreachMinutes: number; // e.g. 6
  sensorStatus: 'MEASURED' | 'ESTIMATED' | 'OFFLINE';
  sensorConfidence: number; // 0.0 - 1.0 (e.g. 0.78 for S12)
  sensorUnavailableName?: string; // e.g. 'Torque Transducer Cell B'
  defectRisk: number; // percentage 0-100, e.g. 78
  activeAnomalies: string[];
  bufferCapacityPercent: number; // 0-100
  upstreamStationId?: string;
  downstreamStationId?: string;
  torqueNm: number;
  temperatureC: number;
  vibrationG: number;
  qualityStatus: 'PASS' | 'WARN' | 'DEFECT';
  recentCycleHistory: number[]; // e.g. [58, 59, 60, 61, 62]
  description: string;
  directSensors: { name: string; type: string; status: 'MEASURED' | 'NORMAL' }[];
  inferredSensors: { name: string; confidence: number; status: 'INFERRED' }[];
}

export interface Vehicle {
  vehicleId: string; // e.g. 'VH-00412'
  model: 'V-Sedan' | 'V-SUV' | 'V-GT' | 'V-Cross';
  vin: string;
  timestamp: string;
  currentStationId: string;
  stationName: string;
  cycleTime: number;
  torque: number;
  temperature: number;
  vibration: number;
  qualityStatus: 'PASS' | 'WARN' | 'REWORK' | 'DEFECT';
  defectNotes?: string;
  shift: 'Shift 1' | 'Shift 2' | 'Shift 3';
  operator: string;
}

export interface RiskContributor {
  name: string;
  percentage: number;
  impactScore: number;
  category: 'Cycle Time' | 'Torque' | 'Upstream' | 'Thermal' | 'Operator' | 'Other';
  color: string;
  description: string;
}

export interface RootCauseNode {
  stationId: string;
  stationName: string;
  status: StationStatus;
  role: 'QUALITY EVENT' | 'WATCH' | 'PREDICTED' | 'LIKELY CONTRIBUTOR' | 'UPSTREAM SOURCE';
  description: string;
  contributionPercent: number;
  metric: string;
  isFocus?: boolean;
}

export interface Recommendation {
  id: string;
  title: string;
  stationId: string;
  stationName: string;
  category: 'Maintenance' | 'Quality' | 'Process' | 'Buffer';
  urgency: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  description: string;
  reason: string;
  impact: string;
  confidence: number;
  primaryAction: string;
  secondaryAction?: string;
  status: 'PENDING' | 'ACKNOWLEDGED' | 'EXECUTED' | 'DISMISSED';
  timestamp: string;
}

export interface SupervisorDecisionRecord {
  id: string;
  recommendationId: string;
  stationId: string;
  action: string;
  timestamp: string;
  supervisor: string;
  resultMessage: string;
  statusAfter: string;
}

export type ScenarioId = 'normal' | 's18_slowdown' | 'sensor_failure' | 'defect_propagation' | 'cascading';

export interface SimulationScenario {
  id: ScenarioId;
  name: string;
  badge: string;
  description: string;
  impact: string;
  whatChanged: {
    metric: string;
    before: string;
    after: string;
    diff: string;
  };
}

export interface PredictionTimelinePoint {
  vehicleIndex: number;
  label: string;
  measured?: number;
  predicted?: number;
  limit: number;
  isBreachPoint?: boolean;
}
