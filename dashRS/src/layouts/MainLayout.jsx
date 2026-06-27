import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { Navbar } from '../components/Navbar';

export const MainLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div class="flex min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* Sidebar Container */}
      <Sidebar 
        isCollapsed={isCollapsed} 
        setIsCollapsed={setIsCollapsed} 
        mobileOpen={mobileOpen} 
        setMobileOpen={setMobileOpen} 
      />

      {/* Main Content Pane */}
      <div class="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Navbar Header */}
        <Navbar setMobileOpen={setMobileOpen} />

        {/* Dynamic Pages Area */}
        <main class="flex-1 overflow-y-auto px-6 py-8 lg:px-8 bg-slate-50 dark:bg-slate-950/20 scroll-smooth">
          {/* Outlet is rendered dynamically based on active page route */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};
