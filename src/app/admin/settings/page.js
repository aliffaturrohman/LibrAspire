'use client';

import React, { useState } from 'react';
import { 
  Card, 
  Button, 
  Input, 
  Tabs,
} from '@/components/ui';
import { 
  User, 
  Lock, 
  Bell, 
  Camera, 
  Save, 
  Mail, 
  ShieldCheck,
  Smartphone,
  Globe,
  Shield
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabItems = [
    { id: 'profile', label: 'Admin Profile', icon: User },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="space-y-8 relative">
      {/* Background Blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl -z-10" />

      {/* Header Section */}
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold text-primary tracking-tight">System Settings</h1>
        <p className="text-secondary font-medium">Manage your administrator profile, security protocols, and system alerts.</p>
      </div>

      <Tabs 
        items={tabItems.map(tab => ({
          ...tab,
          content: (
            <div className="max-w-4xl">
              {activeTab === 'profile' && <ProfileTab />}
              {activeTab === 'security' && <SecurityTab />}
              {activeTab === 'notifications' && <NotificationsTab />}
            </div>
          )
        }))}
        selectedKey={activeTab}
        onSelectionChange={setActiveTab}
      />
    </div>
  );
}

function ProfileTab() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <Card className="p-8 rounded-3xl border-border/40 shadow-sm bg-white">
        <div className="flex flex-col md:flex-row gap-10">
          {/* Avatar Section */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative group">
              <div className="w-32 h-32 rounded-3xl bg-slate-100 flex items-center justify-center overflow-hidden border-4 border-white shadow-xl">
                 <img src="https://i.pravatar.cc/150?u=admin" alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <button className="absolute -bottom-2 -right-2 p-2 bg-primary text-white rounded-xl shadow-lg hover:bg-secondary transition-all">
                <Camera size={18} />
              </button>
            </div>
            <div className="text-center">
              <div className="flex items-center gap-2 justify-center">
                <p className="text-sm font-bold text-primary">System Admin</p>
                <Shield size={14} className="text-rose-500" />
              </div>
              <p className="text-[10px] font-medium text-secondary">Staff ID: ADM-2026-01</p>
            </div>
          </div>

          {/* Form Section */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Input label="Full Name" placeholder="System Administrator" name="name" className="h-11" />
            <Input label="Official Email" placeholder="admin@libra.com" type="email" name="email" className="h-11" />
            <Input label="Staff ID" placeholder="ADM-2026-01" name="staff_id" className="h-11" disabled />
            <Input label="System Department" placeholder="Central Administration" name="department" className="h-11" />
            <div className="sm:col-span-2">
              <Input label="Admin Bio / Signature" placeholder="Overseeing library operations and system security." name="bio" className="h-11" />
            </div>
          </div>
        </div>
        
        <div className="mt-10 pt-6 border-t border-border/40 flex justify-end">
          <Button variant="primary" className="h-11 px-8 rounded-xl font-bold shadow-lg shadow-primary/20 gap-2">
            <Save size={18} />
            Save Admin Profile
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

function SecurityTab() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <Card className="p-8 rounded-3xl border-border/40 shadow-sm bg-white">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-blue-50 text-accent rounded-xl">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-primary">Update Security Credentials</h3>
            <p className="text-xs text-secondary font-medium">Manage your administrative password and two-factor authentication.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 max-w-md">
          <Input label="Current Password" type="password" placeholder="••••••••" className="h-11" />
          <Input label="New Admin Password" type="password" placeholder="••••••••" className="h-11" />
          <Input label="Confirm Password" type="password" placeholder="••••••••" className="h-11" />
        </div>

        <div className="mt-10 pt-6 border-t border-border/40 flex justify-end gap-3">
          <Button variant="outline" className="h-11 px-6 rounded-xl font-bold border-border/60 text-secondary">
            Setup 2FA
          </Button>
          <Button variant="primary" className="h-11 px-8 rounded-xl font-bold shadow-lg shadow-primary/20">
            Update Credentials
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

function NotificationsTab() {
  const settings = [
    { id: 'admin_alert', title: 'System Alerts', desc: 'Critical alerts about server health and database status.', icon: Shield },
    { id: 'email_reports', title: 'Daily Reports', desc: 'Receive automated library activity summaries via email.', icon: Mail },
    { id: 'push_approvals', title: 'Approval Notifications', desc: 'Get notified when new loan requests require your attention.', icon: Smartphone },
    { id: 'browser_security', title: 'Security Logs', desc: 'Real-time browser notifications for failed login attempts.', icon: Globe },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <Card className="p-8 rounded-3xl border-border/40 shadow-sm bg-white">
        <div className="space-y-8">
          {settings.map((item) => (
            <div key={item.id} className="flex items-start justify-between group">
              <div className="flex gap-4">
                <div className="p-3 bg-slate-50 text-secondary group-hover:bg-primary group-hover:text-white transition-colors duration-300 rounded-xl">
                  <item.icon size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-primary">{item.title}</h4>
                  <p className="text-xs text-secondary font-medium">{item.desc}</p>
                </div>
              </div>
              <div className="relative inline-flex items-center cursor-pointer group">
                <input type="checkbox" className="sr-only peer" defaultChecked={item.id !== 'browser_security'} />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-border/40 flex justify-end">
          <Button variant="primary" className="h-11 px-8 rounded-xl font-bold shadow-lg shadow-primary/20">
            Save Preferences
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
