'use client';

import React, { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react';
import {
  Recommendation,
  ScenarioId,
  Station,
  SupervisorDecisionRecord,
  Vehicle,
} from '../types/factory';
import {
  createInitialSimulationState,
  recalculateSimulationState,
  SimulationSnapshot,
  stepSimulationVehicle,
} from '../lib/simulation/simulationEngine';
import { generateRootCauseAnalysis, RootCauseAnalysisResult } from '../lib/root-cause/rootCauseEngine';
import { calculateDefectIntelligence, DefectRiskAnalysis } from '../lib/prediction/defectEngine';

interface SimulationContextType {
  state: SimulationSnapshot;
  selectedStationId: string;
  setSelectedStationId: (id: string) => void;
  selectedStation: Station;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
  isDemoModeOpen: boolean;
  setIsDemoModeOpen: (open: boolean) => void;
  isMobileNavOpen: boolean;
  setIsMobileNavOpen: (open: boolean) => void;
  demoStep: number;
  setDemoStep: (step: number) => void;
  nextDemoStep: () => void;
  prevDemoStep: () => void;
  setScenario: (scenario: ScenarioId) => void;
  setSpeed: (speed: number) => void;
  togglePlay: () => void;
  resetSimulation: () => void;
  stepVehicle: () => void;
  setS18CycleTime: (time: number) => void;
  executeSupervisorAction: (recommendationId: string, action: string) => void;
  rootCauseData: RootCauseAnalysisResult;
  defectData: DefectRiskAnalysis;
  lastUpdatedSecondsAgo: number;
}

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

export function SimulationProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SimulationSnapshot>(() => createInitialSimulationState());
  const [selectedStationId, setSelectedStationId] = useState<string>('S18');
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isDemoModeOpen, setIsDemoModeOpen] = useState<boolean>(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState<boolean>(false);
  const [demoStep, setDemoStep] = useState<number>(0);
  const [lastUpdatedSecondsAgo, setLastUpdatedSecondsAgo] = useState<number>(0);

  // Selected station helper
  const selectedStation = useMemo(() => {
    return state.stations.find((s) => s.id === selectedStationId) || state.stations[0];
  }, [state.stations, selectedStationId]);

  // Root cause analysis derived from current S18 state
  const s18Station = useMemo(() => {
    return state.stations.find((s) => s.id === 'S18') || state.stations[0];
  }, [state.stations]);

  const rootCauseData = useMemo(() => {
    return generateRootCauseAnalysis(s18Station.currentCycleTime, s18Station.riskScore);
  }, [s18Station.currentCycleTime, s18Station.riskScore]);

  const defectData = useMemo(() => {
    return calculateDefectIntelligence(s18Station.riskScore, s18Station.currentCycleTime);
  }, [s18Station.riskScore, s18Station.currentCycleTime]);

  // Periodic heartbeat timer
  useEffect(() => {
    const timer = setInterval(() => {
      setLastUpdatedSecondsAgo((prev) => (prev >= 60 ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Live simulation tick loop
  useEffect(() => {
    if (!state.isRunning) return;

    const intervalMs = Math.max(800, 3000 / state.speed);
    const interval = setInterval(() => {
      setState((prev) => {
        setLastUpdatedSecondsAgo(0);
        return stepSimulationVehicle(prev);
      });
    }, intervalMs);

    return () => clearInterval(interval);
  }, [state.isRunning, state.speed]);

  const setScenario = useCallback((scenario: ScenarioId) => {
    setState((prev) => recalculateSimulationState(prev, scenario));
    setLastUpdatedSecondsAgo(0);
  }, []);

  const setSpeed = useCallback((speed: number) => {
    setState((prev) => ({ ...prev, speed }));
  }, []);

  const togglePlay = useCallback(() => {
    setState((prev) => ({ ...prev, isRunning: !prev.isRunning }));
  }, []);

  const resetSimulation = useCallback(() => {
    setState(createInitialSimulationState());
    setDemoStep(0);
    setLastUpdatedSecondsAgo(0);
  }, []);

  const stepVehicle = useCallback(() => {
    setState((prev) => {
      setLastUpdatedSecondsAgo(0);
      return stepSimulationVehicle(prev);
    });
  }, []);

  const setS18CycleTime = useCallback((time: number) => {
    setState((prev) => recalculateSimulationState(prev, prev.currentScenario, time));
    setLastUpdatedSecondsAgo(0);
  }, []);

  const executeSupervisorAction = useCallback(
    (recommendationId: string, action: string) => {
      setState((prev) => {
        const updatedRecs = prev.activeRecommendations.map((r) => {
          if (r.id === recommendationId) {
            return { ...r, status: 'EXECUTED' as const };
          }
          return r;
        });

        const newDecision: SupervisorDecisionRecord = {
          id: `DEC-${Date.now().toString().slice(-4)}`,
          recommendationId,
          stationId: 'S18',
          action,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          supervisor: 'J. Doe (Line Manager)',
          resultMessage: `Action "${action}" acknowledged & executed. Mitigating Station 18 drift.`,
          statusAfter: 'DISPATCHED',
        };

        // When maintenance is dispatched on S18, stabilize the cycle time and risk!
        const stabilizedState = recalculateSimulationState(prev, 'normal', 58.2);

        return {
          ...stabilizedState,
          activeRecommendations: updatedRecs,
          decisionHistory: [newDecision, ...prev.decisionHistory],
        };
      });
    },
    []
  );

  // Demo mode step progression
  const nextDemoStep = useCallback(() => {
    setDemoStep((prev) => {
      const next = Math.min(7, prev + 1);
      // Coordinate simulation state with demo steps:
      // Step 0: 58s (Normal baseline)
      // Step 1: 59s
      // Step 2: 60s
      // Step 3: 61s
      // Step 4: 62s (Trend detected & Risk 82%)
      // Step 5: Root cause & S12 missing sensor (78%)
      // Step 6: AI recommendation generated
      // Step 7: Supervisor executes action
      if (next === 0) setS18CycleTime(58.0);
      else if (next === 1) setS18CycleTime(59.0);
      else if (next === 2) setS18CycleTime(60.0);
      else if (next === 3) setS18CycleTime(61.0);
      else if (next === 4) setS18CycleTime(62.0);
      else if (next === 7) executeSupervisorAction('REC-001', 'Dispatch Maintenance');

      return next;
    });
  }, [setS18CycleTime, executeSupervisorAction]);

  const prevDemoStep = useCallback(() => {
    setDemoStep((prev) => Math.max(0, prev - 1));
  }, []);

  return (
    <SimulationContext.Provider
      value={{
        state,
        selectedStationId,
        setSelectedStationId,
        selectedStation,
        isDrawerOpen,
        setIsDrawerOpen,
        isDemoModeOpen,
        setIsDemoModeOpen,
        isMobileNavOpen,
        setIsMobileNavOpen,
        demoStep,
        setDemoStep,
        nextDemoStep,
        prevDemoStep,
        setScenario,
        setSpeed,
        togglePlay,
        resetSimulation,
        stepVehicle,
        setS18CycleTime,
        executeSupervisorAction,
        rootCauseData,
        defectData,
        lastUpdatedSecondsAgo,
      }}
    >
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const context = useContext(SimulationContext);
  if (!context) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
}
