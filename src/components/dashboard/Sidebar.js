'use client';

import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  History, 
  Heart,
  MessageSquare, 
  Settings, 
  LogOut, 
  X,
  ChevronLeft,
  ChevronRight,
  Shield,
  Key,
  Users as UsersIcon,
  BookCopy,
  ClipboardCheck,
  RotateCcw,
  BarChart
} from 'lucide-react';
import { Button, Tooltip, Avatar } from '@heroui/react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import authService from '@/services/authService';

const memberItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { name: 'Catalog', icon: BookOpen, path: '/dashboard/catalogue' },
  { name: 'My Loans', icon: History, path: '/dashboard/loans' },
  { name: 'Wishlist', icon: Heart, path: '/dashboard/wishlist' },
  { name: 'Contact', icon: MessageSquare, path: '/contact' },
  { name: 'Settings', icon: Settings, path: '/dashboard/settings' },
];

const adminItems = [
  { name: 'Admin Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
  { name: 'Role Mgmt', icon: Shield, path: '/admin/roles' },
  { name: 'Permission Mgmt', icon: Key, path: '/admin/permissions' },
  { name: 'User Mgmt', icon: UsersIcon, path: '/admin/users' },
  { name: 'Book Mgmt', icon: BookCopy, path: '/admin/books' },
  { name: 'Loan Approval', icon: ClipboardCheck, path: '/admin/approvals' },
  { name: 'Return Confirm', icon: RotateCcw, path: '/admin/returns' },
  { name: 'Reports', icon: BarChart, path: '/admin/reports' },
  { name: 'Settings', icon: Settings, path: '/admin/settings' },
];

export default function Sidebar({ 
  role = 'member',
  isMobileOpen, 
  toggleMobile, 
  isCollapsed, 
  toggleCollapse 
}) {
  const pathname = usePathname();
  const sidebarWidth = isCollapsed ? 'w-20' : 'w-64';
  const menuItems = role === 'admin' ? adminItems : memberItems;

  const NavItem = ({ item }) => {
    const isActive = pathname === item.path;
    const Icon = item.icon;

    return (
      <Link href={item.path} className="block mb-2">
        <div className={`
          flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
          ${isActive 
            ? 'bg-primary text-white shadow-md' 
            : 'text-secondary hover:bg-slate-100 hover:text-primary'}
          ${isCollapsed ? 'justify-center px-0' : ''}
        `}>
          <Icon size={20} />
          {!isCollapsed && <span className="font-medium text-sm">{item.name}</span>}
          {isCollapsed && (
            <div className="sr-only">{item.name}</div>
          )}
        </div>
      </Link>
    );
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={toggleMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 left-0 h-screen bg-surface border-r border-border z-50 transition-all duration-300 ease-in-out
        ${isMobileOpen 
          ? 'translate-x-0 w-64' 
          : 'max-lg:-translate-x-full'} 
        ${sidebarWidth}
      `}>
        {/* Logo Section */}
        <div className="p-6 flex items-center justify-between h-16 shrink-0">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shrink-0">
               <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
            </div>
            {!isCollapsed && (
              <span className="font-bold text-xl tracking-tight text-primary truncate">LibraAspire</span>
            )}
          </div>
          
          {/* Desktop Collapse Toggle */}
          <Button 
            isIconOnly
            variant="ghost"
            size="sm"
            onPress={toggleCollapse}
            className="hidden lg:flex border-border text-secondary hover:bg-slate-50 transition-colors rounded-lg shrink-0"
          >
            {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </Button>

          {/* Mobile Close Button */}
          <Button 
            isIconOnly
            variant="ghost"
            size="sm"
            onPress={toggleMobile} 
            className="lg:hidden text-secondary border-none"
          >
            <X size={20} />
          </Button>
        </div>

        {/* Navigation Section */}
        <nav className="px-4 mt-6 flex-1 overflow-y-auto">
          {menuItems.map((item) => (
            isCollapsed ? (
              <Tooltip key={item.name} delay={0}>
                <Tooltip.Trigger>
                  <div><NavItem item={item} /></div>
                </Tooltip.Trigger>
                <Tooltip.Content placement="right">
                  <p className="text-xs font-bold">{item.name}</p>
                </Tooltip.Content>
              </Tooltip>
            ) : (
              <NavItem key={item.name} item={item} />
            )
          ))}
        </nav>

        {/* User Section / Bottom Action */}
        <div className="p-4 border-t border-border mt-auto shrink-0 bg-surface">
          <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'} p-2`}>
            <Avatar 
              src="https://i.pravatar.cc/150?u=a042581f4e29026704d" 
              size="sm"
              className="shrink-0"
            />
            {!isCollapsed && (
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-semibold truncate">Member User</span>
                <span className="text-xs text-secondary truncate">member@libra.com</span>
              </div>
            )}
          </div>
          
          <Button 
            variant="danger-soft"
            onPress={() => authService.logout()}
            className={`
              w-full flex items-center gap-3 px-4 py-3 mt-2 rounded-xl transition-all
              ${isCollapsed ? 'justify-center px-0' : 'justify-start'}
            `}
          >
            <LogOut size={20} />
            {!isCollapsed && <span className="font-medium text-sm">Logout</span>}
          </Button>
        </div>
      </aside>
    </>
  );
}
