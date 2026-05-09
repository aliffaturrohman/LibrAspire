'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/dashboard/Sidebar';
import Topbar from '@/components/dashboard/Topbar';
import { usePathname } from 'next/navigation';

/**
 * Reusable Dashboard Layout for LibraAspire
 * Handles responsive sidebar states and topbar integration
 */
export default function DashboardLayout({ children, role = 'member' }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  // Close mobile sidebar on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const toggleMobile = () => setIsMobileOpen(!isMobileOpen);
  const toggleCollapse = () => setIsCollapsed(!isCollapsed);

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar - Component handles its own fixed/absolute positioning based on props */}
      <Sidebar 
        role={role}
        isMobileOpen={isMobileOpen} 
        toggleMobile={toggleMobile}
        isCollapsed={isCollapsed}
        toggleCollapse={toggleCollapse}
      />

      {/* Main Content Area */}
      <div className={`
        transition-all duration-300 ease-in-out
        ${isCollapsed ? 'lg:pl-20' : 'lg:pl-64'}
      `}>
        {/* Topbar */}
        <Topbar onMenuClick={toggleMobile} />

        {/* Content Container */}
        <main className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto min-h-[calc(100vh-64px)] overflow-x-hidden">
          {children}
        </main>

        {/* Subtle Dashboard Footer */}
        <footer className="p-6 text-center text-[10px] uppercase tracking-widest text-secondary border-t border-border/30 font-medium">
          &copy; {new Date().getFullYear()} LibraAspire Management System &bull; Modern Academic SaaS
        </footer>
      </div>
    </div>
  );
}
