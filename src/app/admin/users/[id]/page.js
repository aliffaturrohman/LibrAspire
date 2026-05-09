'use client';

import React, { useState, use } from 'react';
import { 
  Card, 
  Button, 
  Input, 
  Select, 
  Badge,
} from '@/components/ui';
import { 
  ArrowLeft, 
  Save, 
  User, 
  Shield, 
  Lock, 
  Mail, 
  CheckCircle2, 
  AlertCircle,
  Hash,
  Activity,
  History,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function EditUserPage({ params }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;

  // Mock User Data
  const [userData, setUserData] = useState({
    id: id,
    name: 'Arvind Sharma',
    email: 'arvind@univ.edu',
    role: 'Member',
    status: 'Active',
    joined: 'Jan 12, 2026',
    department: 'Computer Science',
    studentId: '2026-0001'
  });

  return (
    <div className="space-y-8 relative">
      {/* Background Blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl -z-10" />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/users">
            <Button variant="ghost" size="sm" isIconOnly className="rounded-full border-border">
              <ArrowLeft size={18} />
            </Button>
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-primary tracking-tight">Edit Account</h1>
              <Badge variant={userData.status === 'Active' ? 'primary' : 'danger'} className="text-[9px] uppercase tracking-widest">
                {userData.status}
              </Badge>
            </div>
            <p className="text-xs text-secondary font-medium">System ID: #USR-{id} &bull; Manage user permissions and personal data.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="h-10 text-xs rounded-xl border-border/60 text-secondary px-6">
            View Activity Logs
          </Button>
          <Button variant="primary" className="h-10 text-xs rounded-xl px-8 shadow-lg shadow-primary/20 gap-2">
            <Save size={16} />
            Update User
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Form Sections */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Personal Information */}
          <Card className="p-8 rounded-3xl border-border/40 shadow-sm bg-white">
            <h2 className="text-lg font-bold text-primary mb-8 flex items-center gap-2">
              <User size={20} className="text-accent" />
              Personal Information
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="sm:col-span-2">
                <Input 
                  label="Full Name" 
                  defaultValue={userData.name}
                  placeholder="e.g. Arvind Sharma" 
                  className="h-11" 
                />
              </div>
              <Input 
                label="Email Address" 
                defaultValue={userData.email}
                placeholder="e.g. arvind@univ.edu" 
                type="email" 
                className="h-11" 
              />
              <Input 
                label="Department" 
                defaultValue={userData.department}
                placeholder="e.g. Computer Science" 
                className="h-11" 
              />
              <Input 
                label="Student / Staff ID" 
                defaultValue={userData.studentId}
                placeholder="e.g. 2026-0001" 
                className="h-11" 
              />
            </div>
          </Card>

          {/* Access & Role */}
          <Card className="p-8 rounded-3xl border-border/40 shadow-sm bg-white overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
              <Shield size={120} />
            </div>
            
            <h2 className="text-lg font-bold text-primary mb-8 flex items-center gap-2 relative z-10">
              <Shield size={20} className="text-amber-500" />
              System Role & Access
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
              {/* Role Selection */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-primary block">Assigned Role</label>
                  <Select 
                    defaultValue={userData.role.toLowerCase()}
                    options={[
                      { label: 'Administrator', value: 'admin' },
                      { label: 'Librarian', value: 'librarian' },
                      { label: 'Member', value: 'member' },
                    ]} 
                    className="h-12"
                  />
                </div>
                <div className="flex gap-3 p-4 bg-slate-50 rounded-2xl border border-border/30">
                  <div className="p-2 bg-white text-secondary rounded-lg shadow-sm h-fit">
                    <ShieldCheck size={16} />
                  </div>
                  <p className="text-[11px] text-secondary font-medium leading-relaxed">
                    Elevating a user to <strong>Librarian</strong> or <strong>Admin</strong> grants access to the management console and sensitive library data.
                  </p>
                </div>
              </div>

              {/* Account Status Toggle */}
              <div className="space-y-4">
                <label className="text-sm font-bold text-primary block">Account Status</label>
                <div className={`
                  flex items-center justify-between p-5 rounded-2xl border transition-all duration-300
                  ${userData.status === 'Active' 
                    ? 'bg-emerald-50/50 border-emerald-100' 
                    : 'bg-rose-50/50 border-rose-100'}
                `}>
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl transition-colors ${userData.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                      <Activity size={22} />
                    </div>
                    <div>
                      <p className={`text-sm font-bold ${userData.status === 'Active' ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {userData.status}
                      </p>
                      <p className="text-[10px] text-secondary font-medium">Account is {userData.status === 'Active' ? 'operational' : 'restricted'}</p>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => setUserData(prev => ({ ...prev, status: prev.status === 'Active' ? 'Suspended' : 'Active' }))}
                    className={`
                      w-14 h-7 rounded-full relative transition-all duration-300 shadow-inner
                      ${userData.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-300'}
                    `}
                  >
                    <motion.div 
                      layout
                      className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-md left-1"
                      animate={{ x: userData.status === 'Active' ? 28 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>
                <p className="text-[10px] text-secondary font-medium px-2">
                  <AlertCircle size={12} className="inline mr-1 text-amber-500" />
                  Suspended users cannot borrow books or log into the member portal.
                </p>
              </div>
            </div>
          </Card>

          {/* Security */}
          <Card className="p-8 rounded-3xl border-border/40 shadow-sm bg-white">
            <h2 className="text-lg font-bold text-primary mb-8 flex items-center gap-2">
              <Lock size={20} className="text-rose-500" />
              Security Settings
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Input 
                label="Force Reset Password" 
                type="password" 
                placeholder="Enter new password" 
                className="h-11" 
                description="User will be prompted to use this password on next login."
              />
              <div className="flex flex-col justify-end pb-1.5">
                 <Button variant="outline" className="h-11 rounded-xl border-border/60 text-secondary font-bold text-xs gap-2">
                    <Mail size={16} />
                    Send Password Reset Email
                 </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Meta & Info */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="p-8 rounded-3xl border-none bg-slate-900 text-white relative overflow-hidden shadow-xl shadow-blue-900/10">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <History size={120} />
            </div>
            <div className="relative z-10 space-y-6">
              <h3 className="text-lg font-bold">Account Overview</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-accent">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Join Date</p>
                    <p className="text-sm font-bold">{userData.joined}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-amber-400">
                    <Hash size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Account ID</p>
                    <p className="text-sm font-bold">#USR-{id}</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <div className="flex items-center justify-between py-2">
                  <span className="text-xs text-slate-400">Total Books Borrowed</span>
                  <span className="text-xs font-bold">24</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-xs text-slate-400">Current Overdue</span>
                  <span className="text-xs font-bold text-rose-400">0</span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 rounded-2xl bg-white border-border/40 shadow-sm">
            <div className="flex gap-4">
              <div className="p-3 bg-blue-50 text-accent rounded-xl shadow-sm h-fit">
                <AlertCircle size={24} />
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-primary">Admin Notice</h4>
                <p className="text-[11px] text-secondary leading-relaxed font-medium">
                  Modifying user roles and status is logged as a security event. Ensure you have proper authorization before making these changes.
                </p>
              </div>
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
