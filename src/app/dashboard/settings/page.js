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
  Globe
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabItems = [
    { id: 'profile', label: 'Edit Profile', icon: User },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="space-y-8 relative">
      {/* Background Blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl -z-10" />

      {/* Header Section */}
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold text-primary tracking-tight">Account Settings</h1>
        <p className="text-secondary font-medium">Manage your personal information, security, and notification preferences.</p>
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
                 <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <button className="absolute -bottom-2 -right-2 p-2 bg-primary text-white rounded-xl shadow-lg hover:bg-secondary transition-all">
                <Camera size={18} />
              </button>
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-primary">Member User</p>
              <p className="text-[10px] font-medium text-secondary">Student ID: 2026-0001</p>
            </div>
          </div>

          {/* Form Section */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Input label="Full Name" placeholder="Member User" name="name" className="h-11" />
            <Input label="Email Address" placeholder="member@libra.com" type="email" name="email" className="h-11" />
            <Input label="Student ID" placeholder="2026-0001" name="student_id" className="h-11" disabled />
            <Input label="University Department" placeholder="Computer Science" name="department" className="h-11" />
            <div className="sm:col-span-2">
              <Input label="Bio" placeholder="Passionate about quantum computing and digital libraries." name="bio" className="h-11" />
            </div>
          </div>
        </div>
        
        <div className="mt-10 pt-6 border-t border-border/40 flex justify-end">
          <Button variant="primary" className="h-11 px-8 rounded-xl font-bold shadow-lg shadow-primary/20 gap-2">
            <Save size={18} />
            Save Profile Changes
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
            <h3 className="text-lg font-bold text-primary">Change Password</h3>
            <p className="text-xs text-secondary font-medium">Update your password to keep your account secure.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 max-w-md">
          <Input label="Current Password" type="password" placeholder="••••••••" className="h-11" />
          <Input label="New Password" type="password" placeholder="••••••••" className="h-11" />
          <Input label="Confirm New Password" type="password" placeholder="••••••••" className="h-11" />
        </div>

        <div className="mt-10 pt-6 border-t border-border/40 flex justify-end">
          <Button variant="primary" className="h-11 px-8 rounded-xl font-bold shadow-lg shadow-primary/20">
            Update Password
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}

function NotificationsTab() {
  const settings = [
    { id: 'email_loan', title: 'Email Notifications', desc: 'Get updates about your loan status and due dates.', icon: Mail },
    { id: 'push_loan', title: 'Push Notifications', desc: 'Receive instant alerts for approval and reminders.', icon: Smartphone },
    { id: 'browser_loan', title: 'Browser Alerts', desc: 'Allow browser notifications while using the dashboard.', icon: Globe },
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
                <div className="p-3 bg-slate-50 text-secondary rounded-xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <item.icon size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-primary">{item.title}</h4>
                  <p className="text-xs text-secondary font-medium">{item.desc}</p>
                </div>
              </div>
              <div className="relative inline-flex items-center cursor-pointer group">
                <input type="checkbox" className="sr-only peer" defaultChecked={item.id !== 'browser_loan'} />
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
