'use client';

import React, { useState } from 'react';
import { useSimulation } from '../../context/SimulationContext';
import Link from 'next/link';

export const TopAppBar: React.FC = () => {
  const { state, setIsDemoModeOpen, lastUpdatedSecondsAgo, togglePlay, setIsMobileNavOpen } = useSimulation();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="bg-surface border-b border-outline-variant flex justify-between items-center h-16 px-3 sm:px-4 md:px-grid-margin w-full sticky top-0 z-40 transition-all duration-200 ease-in-out">
      {/* Title & Mobile Menu Trigger & Live Status */}
      <div className="flex items-center gap-2 sm:gap-4 min-w-0">
        {/* Mobile Hamburger Menu Button */}
        <button
          onClick={() => setIsMobileNavOpen(true)}
          aria-label="Open Navigation Menu"
          className="md:hidden flex items-center justify-center p-2 rounded-lg text-primary hover:bg-surface-container active:bg-surface-container-high transition-colors min-w-[40px] min-h-[40px]"
        >
          <span className="material-symbols-outlined text-[24px]">menu</span>
        </button>

        {/* Title */}
        <div className="font-headline-sm text-headline-sm font-bold text-primary truncate hidden md:block">
          Industrial Intelligence
        </div>
        <div className="font-bold text-primary truncate md:hidden text-sm sm:text-base">
          DigitalTwin.ai
        </div>

        {/* Global Simulation Mode Badge from PRD */}
        <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-0.5 sm:py-1 bg-amber-500/10 text-status-watch border border-status-watch/30 rounded-full font-label-caps text-[9px] sm:text-[10px] uppercase font-bold tracking-wider shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-status-watch animate-pulse shrink-0"></span>
          <span className="hidden sm:inline">SIMULATION MODE — Using simulated factory data</span>
          <span className="sm:hidden">SIMULATION</span>
        </div>

        <span className="text-xs text-on-surface-variant font-data-mono hidden xl:inline-block">
          ● Online • Updated: {lastUpdatedSecondsAgo}s ago
        </span>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        {/* Search input (Hidden on small screens) */}
        <div className="relative hidden lg:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search line data..."
            className="pl-9 pr-4 py-1.5 bg-surface-container-low border border-outline-variant rounded-full font-body-sm text-body-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors w-44 lg:w-56"
          />
        </div>

        {/* Play / Pause Toggle Button */}
        <button
          onClick={togglePlay}
          title={state.isRunning ? 'Pause Simulation' : 'Resume Simulation'}
          aria-label={state.isRunning ? 'Pause Simulation' : 'Resume Simulation'}
          className={`flex items-center justify-center gap-1 px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-full text-xs font-bold transition-colors ${
            state.isRunning
              ? 'bg-surface-container-low border border-outline-variant text-on-surface-variant hover:border-primary'
              : 'bg-status-normal text-white hover:bg-status-normal/90'
          }`}
        >
          <span className="material-symbols-outlined text-[16px] sm:text-[18px]">
            {state.isRunning ? 'pause' : 'play_arrow'}
          </span>
          <span className="hidden md:inline">{state.isRunning ? 'Pause' : 'Resume'}</span>
        </button>

        {/* Quick Demo Mode button */}
        <button
          onClick={() => setIsDemoModeOpen(true)}
          className="px-2.5 sm:px-3 py-1.5 min-h-[36px] bg-status-recommended/15 text-status-recommended hover:bg-status-recommended hover:text-white border border-status-recommended/30 rounded-full text-xs font-bold flex items-center gap-1 transition-all"
        >
          <span className="material-symbols-outlined text-[14px] sm:text-[16px]">play_circle</span>
          <span className="hidden sm:inline">Demo Tour</span>
          <span className="sm:hidden">Tour</span>
        </button>

        {/* Action icons */}
        <Link
          href="/recommendations"
          className="text-on-surface-variant hover:text-primary transition-opacity cursor-pointer p-1.5 sm:p-2 rounded-full relative min-w-[36px] min-h-[36px] flex items-center justify-center"
          title="Active Alerts"
          aria-label="Active Alerts"
        >
          <span className="material-symbols-outlined text-[20px]">notifications</span>
          {state.criticalStationsCount > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-status-critical rounded-full animate-ping"></span>
          )}
        </Link>

        {/* User avatar */}
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-slate-300 bg-slate-200 overflow-hidden flex items-center justify-center text-slate-700 font-bold text-xs shrink-0">
          JD
        </div>
      </div>
    </header>
  );
};
