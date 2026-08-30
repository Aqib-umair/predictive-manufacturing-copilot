'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSimulation } from '../../context/SimulationContext';

interface NavItem {
  name: string;
  href: string;
  icon: string;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { name: 'Overview', href: '/', icon: 'dashboard' },
  { name: 'Line Twin', href: '/line-twin', icon: 'precision_manufacturing' },
  { name: 'Station Intelligence', href: '/station-intelligence', icon: 'analytics' },
  { name: 'Defect Intelligence', href: '/defect-intelligence', icon: 'error' },
  { name: 'Root Cause', href: '/root-cause', icon: 'troubleshoot' },
  { name: 'Recommendations', href: '/recommendations', icon: 'auto_awesome' },
  { name: 'Simulation', href: '/simulation', icon: 'model_training' },
  { name: 'Production', href: '/production', icon: 'table_chart' },
];

export const SideNavBar: React.FC = () => {
  const pathname = usePathname();
  const { setIsDemoModeOpen, state, isMobileNavOpen, setIsMobileNavOpen } = useSimulation();

  const isCritical = state.criticalStationsCount > 0;

  const renderNavLinks = () => (
    <>
      <div className="flex-1 overflow-y-auto no-scrollbar space-y-1.5 py-2">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsMobileNavOpen(false)}
              className={`flex items-center justify-between px-3 py-2.5 min-h-[44px] rounded-lg font-body-sm text-body-sm transition-colors duration-200 ease-in-out ${
                isActive
                  ? 'text-on-secondary-container bg-secondary-container font-bold shadow-sm'
                  : 'text-on-primary-container font-medium hover:bg-on-primary-fixed-variant hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-[20px]"
                  style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {item.icon}
                </span>
                <span>{item.name}</span>
              </div>

              {item.name === 'Overview' && isCritical && (
                <span className="w-2 h-2 rounded-full bg-status-critical animate-ping"></span>
              )}
              {item.name === 'Station Intelligence' && isCritical && (
                <span className="px-1.5 py-0.2 bg-status-critical/30 text-status-critical font-data-mono text-[10px] font-bold rounded">
                  S18
                </span>
              )}
            </Link>
          );
        })}

        {/* Demo Mode Button */}
        <div className="pt-3">
          <button
            onClick={() => {
              setIsMobileNavOpen(false);
              setIsDemoModeOpen(true);
            }}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 min-h-[44px] rounded-lg bg-gradient-to-r from-status-recommended to-secondary-container text-white font-bold text-xs shadow-sm hover:opacity-95 transition-opacity"
          >
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
              play_circle
            </span>
            <span>DEMO MODE TOUR</span>
          </button>
        </div>
      </div>

      {/* Footer Profile & Meta */}
      <div className="mt-auto pt-4 border-t border-slate-700 space-y-1">
        <div className="px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/60 mb-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-slate-400">Simulation:</span>
            <span className="text-status-normal font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-status-normal animate-pulse"></span>
              {state.isRunning ? 'Running' : 'Paused'}
            </span>
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400 mt-0.5">
            <span>Scenario:</span>
            <span className="text-slate-200 font-medium truncate max-w-[120px]">{state.currentScenario}</span>
          </div>
        </div>

        <Link
          href="/simulation"
          onClick={() => setIsMobileNavOpen(false)}
          className="flex items-center gap-3 px-3 py-2 min-h-[44px] text-on-primary-container font-medium hover:bg-on-primary-fixed-variant hover:text-white transition-colors duration-200 rounded-lg text-xs"
        >
          <span className="material-symbols-outlined text-[18px]">settings</span>
          <span>Simulation Settings</span>
        </Link>

        <div className="mt-2 flex items-center gap-3 px-2 pt-2">
          <div className="w-8 h-8 rounded-full border border-slate-600 bg-slate-700 overflow-hidden flex items-center justify-center text-white font-bold text-xs shrink-0">
            JD
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="font-body-sm text-body-sm font-semibold text-white truncate">J. Doe</p>
            <p className="font-label-caps text-label-caps text-slate-400 truncate">Line Manager</p>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Fixed SideNavBar */}
      <nav className="fixed left-0 top-0 h-full w-60 bg-slate-deep shadow-md hidden md:flex flex-col py-6 px-4 z-50 transition-all duration-200 ease-in-out">
        {/* Brand Header */}
        <div className="mb-stack-lg flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-white font-bold shrink-0">
            <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
              precision_manufacturing
            </span>
          </div>
          <div>
            <h1 className="font-headline-sm text-headline-sm font-bold text-white leading-tight">DigitalTwin.ai</h1>
            <p className="font-body-sm text-body-sm text-slate-400">V-Series Assembly</p>
          </div>
        </div>

        {renderNavLinks()}
      </nav>

      {/* Mobile Navigation Drawer */}
      {isMobileNavOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileNavOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Content */}
          <div className="relative w-72 max-w-[85vw] bg-slate-deep shadow-2xl flex flex-col py-5 px-4 z-10 animate-in slide-in-from-left duration-200 h-full">
            {/* Drawer Header with Close Button */}
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-700">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-secondary-container flex items-center justify-center text-white font-bold shrink-0">
                  <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
                    precision_manufacturing
                  </span>
                </div>
                <div>
                  <h2 className="font-bold text-sm text-white leading-tight">DigitalTwin.ai</h2>
                  <p className="text-[10px] text-slate-400">V-Series Assembly</p>
                </div>
              </div>

              <button
                onClick={() => setIsMobileNavOpen(false)}
                aria-label="Close navigation menu"
                className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {renderNavLinks()}
          </div>
        </div>
      )}
    </>
  );
};
