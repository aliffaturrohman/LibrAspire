'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  // Close sidebar on mobile when route changes
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar Component */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        isMobile={true} // In this structure, the component handles mobile states
        toggleMobile={toggleSidebar}
      />

      {/* Main Content Area */}
      <div className="lg:pl-64 transition-all duration-300 ease-in-out">
        {/* Topbar */}
        <Topbar onMenuClick={toggleSidebar} />

        {/* Content */}
        <main className="p-6 md:p-8 max-w-7xl mx-auto">
          {children}
        </main>

        {/* Footer Area (Optional for Dashboard) */}
        <footer className="p-6 text-center text-xs text-secondary border-t border-border/50">
          &copy; 2026 LibraAspire System. All rights reserved.
        </footer>
      </div>
      
      {/* 
         Note on Sidebar Width: 
         The sidebar is fixed and has a width of 64 (w-64). 
         The main content area has a padding-left of 64 (lg:pl-64) to offset it.
         For the 'collapsed' state logic, you'd want to synchronize the lg:pl-64 
         with the Sidebar's width state.
      */}
    </div>
  );
}
