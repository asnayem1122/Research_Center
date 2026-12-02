import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { DivisionsNavRail } from '../home/DivisionsNavRail';

export const Layout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-cyan-500/20 selection:text-cyan-400">
      <Navbar />
      <div className="flex-1 w-full flex flex-col lg:flex-row relative">
        {/* Global Static Left Navigation Rail (Desktop) */}
        <aside className="hidden lg:block lg:w-[275px] xl:w-[295px] shrink-0 sticky top-[64px] h-[calc(100vh-64px)] z-30 overflow-hidden border-r border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md">
          <DivisionsNavRail />
        </aside>

        {/* Dynamic Route Content */}
        <main className="flex-1 min-w-0 flex flex-col overflow-x-hidden">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
};
