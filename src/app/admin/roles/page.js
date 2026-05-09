'use client';

import React, { useState } from 'react';
import { 
  Card, 
  Button, 
  Badge, 
  Input,
  Table
} from '@/components/ui';
import { 
  Shield, 
  Key, 
  Plus, 
  Save, 
  ShieldCheck, 
  ShieldAlert,
  Info,
  ChevronRight,
  Lock,
  Unlock
} from 'lucide-react';
import { motion } from 'framer-motion';

const roles = ['Administrator', 'Librarian', 'Member'];

const permissions = [
  { id: 'create_book', label: 'Create Book', category: 'Catalog' },
  { id: 'edit_book', label: 'Edit Book', category: 'Catalog' },
  { id: 'delete_book', label: 'Delete Book', category: 'Catalog' },
  { id: 'approve_loan', label: 'Approve Loan', category: 'Loans' },
  { id: 'reject_loan', label: 'Reject Loan', category: 'Loans' },
  { id: 'manage_users', label: 'Manage Users', category: 'System' },
  { id: 'manage_roles', label: 'Manage Roles', category: 'System' },
  { id: 'view_reports', label: 'View Reports', category: 'Analytics' },
];

const initialMatrix = {
  'Administrator': ['create_book', 'edit_book', 'delete_book', 'approve_loan', 'reject_loan', 'manage_users', 'manage_roles', 'view_reports'],
  'Librarian': ['create_book', 'edit_book', 'approve_loan', 'reject_loan'],
  'Member': ['view_reports'], // Simplified
};

export default function RolePermissionPage() {
  const [matrix, setMatrix] = useState(initialMatrix);

  const togglePermission = (role, permissionId) => {
    setMatrix(prev => {
      const rolePerms = prev[role] || [];
      if (rolePerms.includes(permissionId)) {
        return { ...prev, [role]: rolePerms.filter(p => p !== permissionId) };
      } else {
        return { ...prev, [role]: [...rolePerms, permissionId] };
      }
    });
  };

  return (
    <div className="space-y-8 relative">
      {/* Background Blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl -z-10" />

      {/* Header Section */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-primary tracking-tight">Role Permissions</h1>
          <p className="text-secondary font-medium mt-1">Configure access levels and permission matrix for all system roles.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl border-border/60 text-secondary gap-2 h-11">
             <Plus size={18} />
             Create New Role
          </Button>
          <Button variant="primary" className="rounded-xl px-8 shadow-lg shadow-primary/20 h-11 gap-2">
            <Save size={18} />
            Save Matrix Changes
          </Button>
        </div>
      </section>

      {/* Role Cards Quick View */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {roles.map((role) => (
          <Card key={role} className="p-6 rounded-2xl border-none shadow-sm bg-white hover:shadow-md transition-all duration-300 group">
             <div className="flex items-center justify-between mb-4">
               <div className={`p-3 rounded-xl ${role === 'Administrator' ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-accent'} transition-colors group-hover:bg-primary group-hover:text-white`}>
                 <Shield size={24} />
               </div>
               <Badge variant="secondary" className="text-[10px]">{matrix[role]?.length || 0} Permissions</Badge>
             </div>
             <h3 className="text-base font-bold text-primary mb-1">{role}</h3>
             <p className="text-xs text-secondary font-medium">Full access to {role === 'Administrator' ? 'all modules' : role === 'Librarian' ? 'catalog and loans' : 'member features'}.</p>
          </Card>
        ))}
      </div>

      {/* Permission Matrix */}
      <Card className="rounded-[2rem] border-none shadow-xl shadow-blue-900/5 bg-white overflow-hidden">
        <div className="p-6 border-b border-border/40 flex items-center justify-between bg-slate-50/50">
          <h2 className="text-lg font-bold text-primary flex items-center gap-2">
            <Key size={20} className="text-accent" />
            Permission Matrix
          </h2>
          <div className="flex items-center gap-2 text-[10px] font-bold text-secondary uppercase tracking-widest">
            <Info size={14} className="text-accent" />
            Changes affect all users in the role
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-white z-20 shadow-sm">
              <tr className="border-b border-border/40">
                <th className="px-8 py-5 text-xs font-bold text-secondary uppercase tracking-widest bg-slate-50/30 w-1/3">Permission Name</th>
                {roles.map(role => (
                  <th key={role} className="px-8 py-5 text-center">
                    <span className="text-xs font-black text-primary uppercase tracking-tighter">{role}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {permissions.map((perm) => (
                <tr key={perm.id} className="group hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-primary">{perm.label}</span>
                      <span className="text-[10px] text-secondary font-medium uppercase tracking-widest mt-1">{perm.category}</span>
                    </div>
                  </td>
                  {roles.map(role => {
                    const isChecked = matrix[role]?.includes(perm.id);
                    return (
                      <td key={role} className="px-8 py-5 text-center">
                        <div className="flex justify-center">
                          <button
                            onClick={() => togglePermission(role, perm.id)}
                            className={`
                              w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300
                              ${isChecked 
                                ? 'bg-emerald-50 text-emerald-600 shadow-sm border border-emerald-100' 
                                : 'bg-slate-50 text-slate-300 border border-transparent hover:border-slate-200'}
                            `}
                          >
                            {isChecked ? <Unlock size={18} /> : <Lock size={18} />}
                          </button>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Footer Info */}
      <div className="flex items-center justify-between px-8 py-5 bg-slate-900 text-white rounded-3xl shadow-xl shadow-blue-900/10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-accent">
            <ShieldCheck size={24} />
          </div>
          <div>
            <p className="text-sm font-bold">Dynamic Access Management</p>
            <p className="text-xs text-slate-400 font-medium">Update permissions in real-time without system restart.</p>
          </div>
        </div>
        <Button variant="secondary" className="font-bold text-xs h-10 px-6 rounded-xl bg-white text-slate-900 hover:bg-slate-100">
          View Audit Logs
          <ChevronRight size={16} className="ml-2" />
        </Button>
      </div>
    </div>
  );
}
