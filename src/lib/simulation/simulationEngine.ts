import { INITIAL_STATIONS } from '../../data/initialStations';
import {
  Recommendation,
  ScenarioId,
  Station,
  SupervisorDecisionRecord,
  Vehicle,
} from '../../types/factory';
import { calculateBottleneckPrediction } from '../prediction/bottleneckEngine';
import { calculateDefectIntelligence } from '../prediction/defectEngine';
import { generateRecommendations } from '../recommendation/recommendationEngine';
import { generateRootCauseAnalysis } from '../root-cause/rootCauseEngine';
import { analyzeCycleTimeTrend } from '../prediction/trendEngine';

export interface SimulationSnapshot {
  isRunning: boolean;
  speed: number;
  currentScenario: ScenarioId;
  totalVehiclesProduced: number;
  targetVehicles: number;
  lineEfficiency: number;
  predictedIssuesCount: number;
  criticalStationsCount: number;
  simulationTimeSeconds: number;
  stations: Station[];
  recentVehicles: Vehicle[];
  activeRecommendations: Recommendation[];
  decisionHistory: SupervisorDecisionRecord[];
  s18CycleTimeOverride?: number;
  latestAnomalyMessage?: string;
}

const VEHICLE_MODELS: ('V-Sedan' | 'V-SUV' | 'V-GT' | 'V-Cross')[] = ['V-Sedan', 'V-SUV', 'V-GT', 'V-Cross'];
const OPERATORS = ['M. Fischer', 'A. Vance', 'S. Chen', 'T. Kovacs', 'L. Rossi'];

export function generateInitialVehicles(count: number): Vehicle[] {
  const vehicles: Vehicle[] = [];
  const baseId = 412;

  for (let i = 0; i < count; i++) {
    const idNum = baseId - (count - 1 - i);
    const model = VEHICLE_MODELS[i % VEHICLE_MODELS.length];
    const isLatest = i >= count - 5;
    const s18Cycle = isLatest ? 58.0 + (i - (count - 5)) * 1.0 : 58.0 + (Math.random() * 0.4 - 0.2);

    vehicles.push({
      vehicleId: `VH-00${idNum}`,
      model,
      vin: `1VAGY${idNum}X${78200 + idNum}`,
      timestamp: `${new Date(Date.now() - (count - i) * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      currentStationId: isLatest ? 'S18' : `S${Math.floor(Math.random() * 30 + 1).toString().padStart(2, '0')}`,
      stationName: isLatest ? 'Door Assembly' : 'Assembly Line',
      cycleTime: Number(s18Cycle.toFixed(1)),
      torque: Number((41.8 + Math.sin(i) * 2.1).toFixed(1)),
      temperature: Number((27.4 + Math.cos(i) * 0.8).toFixed(1)),
      vibration: Number((0.31 + (Math.random() * 0.05 - 0.02)).toFixed(2)),
      qualityStatus: isLatest && i === count - 1 ? 'WARN' : 'PASS',
      defectNotes: isLatest && i === count - 1 ? 'Door sash torque variance alert' : undefined,
      shift: 'Shift 1',
      operator: OPERATORS[i % OPERATORS.length],
    });
  }

  return vehicles;
}

export function createInitialSimulationState(): SimulationSnapshot {
  const stations = JSON.parse(JSON.stringify(INITIAL_STATIONS)) as Station[];
  const recentVehicles = generateInitialVehicles(15);
  const s18 = stations.find((s) => s.id === 'S18') || stations[0];
  const initialRecommendations = generateRecommendations(s18.currentCycleTime, s18.riskScore);

  return {
    isRunning: true,
    speed: 1,
    currentScenario: 's18_slowdown',
    totalVehiclesProduced: 1248, // Matches Stitch KPI card
    targetVehicles: 1300,
    lineEfficiency: 92.4, // Matches Stitch KPI card
    predictedIssuesCount: 3, // Matches Stitch KPI card
    criticalStationsCount: 1, // Matches Stitch KPI card
    simulationTimeSeconds: 2700, // T+00:45:00
    stations,
    recentVehicles,
    activeRecommendations: initialRecommendations,
    decisionHistory: [
      {
        id: 'DEC-001',
        recommendationId: 'REC-INIT',
        stationId: 'S11',
        action: 'Clamp Calibration Confirmed',
        timestamp: '08:15 AM',
        supervisor: 'J. Doe (Line Manager)',
        resultMessage: 'S11 side member clamp geometry calibrated successfully.',
        statusAfter: 'RESOLVED',
      },
    ],
  };
}

/**
 * Recomputes all predictions, trends, and risk metrics for a given station list and scenario
 */
export function recalculateSimulationState(
  currentState: SimulationSnapshot,
  scenario: ScenarioId,
  s18CycleOverride?: number
): SimulationSnapshot {
  const stations = currentState.stations.map((s) => ({ ...s }));
  let s18Cycle = s18CycleOverride ?? (scenario === 's18_slowdown' ? 60.4 : 58.0);
  let lineEfficiency = 92.4;
  let predictedIssuesCount = 3;
  let criticalStationsCount = 1;

  if (scenario === 'normal') {
    s18Cycle = 58.0;
    lineEfficiency = 98.2;
    predictedIssuesCount = 0;
    criticalStationsCount = 0;
  } else if (scenario === 'sensor_failure') {
    s18Cycle = 58.4;
    predictedIssuesCount = 2;
    criticalStationsCount = 0;
  } else if (scenario === 'defect_propagation') {
    s18Cycle = 61.2;
    lineEfficiency = 89.1;
    predictedIssuesCount = 4;
    criticalStationsCount = 2;
  } else if (scenario === 'cascading') {
    s18Cycle = 62.8;
    lineEfficiency = 84.5;
    predictedIssuesCount = 6;
    criticalStationsCount = 3;
  }

  // Update Station 18
  const s18 = stations.find((s) => s.id === 'S18');
  if (s18) {
    s18.currentCycleTime = Number(s18Cycle.toFixed(1));
    if (scenario === 'normal') {
      s18.recentCycleHistory = [58.0, 58.1, 57.9, 58.0, 58.0];
      s18.torqueNm = 45.0;
      s18.temperatureC = 23.5;
      s18.vibrationG = 0.12;
      s18.bufferCapacityPercent = 35;
    } else {
      // Dynamic cycle sequence based on override or slowdown
      const base = Math.max(56, s18Cycle - 2.4);
      s18.recentCycleHistory = [
        Number((base).toFixed(1)),
        Number((base + 0.6).toFixed(1)),
        Number((base + 1.2).toFixed(1)),
        Number((base + 1.8).toFixed(1)),
        Number(s18Cycle.toFixed(1)),
      ];
      s18.bufferCapacityPercent = Math.min(99, Math.round(50 + (s18Cycle - 58.0) * 11));
    }

    const trend = analyzeCycleTimeTrend(s18.recentCycleHistory);
    s18.trend = trend.trend;
    s18.trendSlope = trend.slope;

    const prediction = calculateBottleneckPrediction({
      currentCycleTime: s18.currentCycleTime,
      targetCycleTime: s18.targetCycleTime,
      cycleTimeLimit: s18.cycleTimeLimit,
      trendResult: trend,
      isStation18: true,
    });

    s18.riskScore = scenario === 'normal' ? 6 : prediction.riskScore;
    s18.predictedBreachVehicles = scenario === 'normal' ? 99 : prediction.breachHorizonVehicles;
    s18.predictedBreachMinutes = scenario === 'normal' ? 99 : prediction.breachHorizonMinutes;
    s18.status = scenario === 'normal' ? 'NORMAL' : prediction.status;
    s18.defectRisk = scenario === 'normal' ? 4 : Math.min(95, Math.round(s18.riskScore * 0.95));
  }

  // Update Station 12 (Sensor gap scenario)
  const s12 = stations.find((s) => s.id === 'S12');
  if (s12) {
    if (scenario === 'sensor_failure' || scenario === 's18_slowdown') {
      s12.sensorStatus = 'ESTIMATED';
      s12.sensorConfidence = 0.78;
      s12.status = 'WATCH';
    } else {
      s12.sensorStatus = 'MEASURED';
      s12.sensorConfidence = 0.98;
      s12.status = 'NORMAL';
    }
  }

  // Recalculate recommendations
  const activeRecs = generateRecommendations(s18 ? s18.currentCycleTime : 60.4, s18 ? s18.riskScore : 82);

  return {
    ...currentState,
    currentScenario: scenario,
    lineEfficiency,
    predictedIssuesCount,
    criticalStationsCount,
    stations,
    activeRecommendations: activeRecs,
    s18CycleTimeOverride: s18CycleOverride,
  };
}

/**
 * Steps the simulation forward by 1 vehicle cycle
 */
export function stepSimulationVehicle(currentState: SimulationSnapshot): SimulationSnapshot {
  const nextVehiclesProduced = currentState.totalVehiclesProduced + 1;
  const newVehicleId = `VH-00${413 + (nextVehiclesProduced - 1249)}`;
  const model = VEHICLE_MODELS[nextVehiclesProduced % VEHICLE_MODELS.length];
  const s18 = currentState.stations.find((s) => s.id === 'S18');
  const currentS18Cycle = s18 ? s18.currentCycleTime : 60.4;

  const newVehicle: Vehicle = {
    vehicleId: newVehicleId,
    model,
    vin: `1VAGY${nextVehiclesProduced}X${78200 + (nextVehiclesProduced % 1000)}`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    currentStationId: 'S18',
    stationName: 'Door Assembly',
    cycleTime: currentS18Cycle,
    torque: Number((41.8 + Math.random() * 2.0).toFixed(1)),
    temperature: Number((27.4 + Math.random() * 0.6).toFixed(1)),
    vibration: Number((0.31 + Math.random() * 0.04).toFixed(2)),
    qualityStatus: currentS18Cycle > 61.0 ? 'WARN' : 'PASS',
    shift: 'Shift 1',
    operator: OPERATORS[nextVehiclesProduced % OPERATORS.length],
  };

  const updatedVehicles = [newVehicle, ...currentState.recentVehicles.slice(0, 19)];

  return {
    ...currentState,
    totalVehiclesProduced: nextVehiclesProduced,
    simulationTimeSeconds: currentState.simulationTimeSeconds + 60,
    recentVehicles: updatedVehicles,
  };
}
