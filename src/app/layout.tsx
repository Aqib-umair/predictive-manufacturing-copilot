import type { Metadata } from 'next';
import './globals.css';
import { SimulationProvider } from '../context/SimulationContext';
import { SideNavBar } from '../components/layout/SideNavBar';
import { TopAppBar } from '../components/layout/TopAppBar';
import { DemoModeModal } from '../components/shared/DemoModeModal';
import { StationDrawer } from '../components/shared/StationDrawer';

export const metadata: Metadata = {
  title: 'DigitalTwin.ai — Predictive Intelligence for Vehicle Assembly Lines',
  description:
    'Predictive decision-support system transforming production data into early warning trends, bottleneck predictions, root cause paths, and actionable recommendations.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
      </head>
      <body className="text-on-background bg-background font-body-md antialiased overflow-x-hidden min-h-screen flex">
        <SimulationProvider>
          <SideNavBar />
          <div className="flex-1 flex flex-col md:ml-60 min-h-screen w-full min-w-0">
            <TopAppBar />
            <main className="flex-1 p-3 sm:p-4 md:p-6 lg:p-grid-margin overflow-y-auto w-full min-w-0">{children}</main>
          </div>
          <DemoModeModal />
          <StationDrawer />
        </SimulationProvider>
      </body>
    </html>
  );
}
