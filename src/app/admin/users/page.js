'use client';

import React, { useState } from 'react';
import { 
  Table, 
  Button, 
  Badge, 
  Input, 
  Select, 
  Card 
} from '@/components/ui';
import { 
  Search, 
  UserPlus, 
  MoreVertical, 
  UserCheck, 
  UserX, 
  Shield, 
  Mail, 
  Calendar,
  Filter,
  Eye,
  Edit
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import userService from '@/services/userService';
import { useApi } from '@/hooks/useApi';
import { toast } from 'sonner';

export default function UserManagementPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');

  const { data: userResponse, loading, request: fetchUsers } = useApi(() => 
    userService.getUsers({ search: searchQuery, role: selectedRole })
  );

  const users = userResponse?.data || [];

  React.useEffect(() => {
    const timer = setTimeout(() => {
      fetchUsers();
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedRole]);

  const toggleStatus = async (id) => {
    try {
      await userService.toggleStatus(id);
      toast.success('User status updated');
      fetchUsers();
    } catch (error) {
      toast.error('Failed to update user status');
    }
  };

  return (
    <div className="space-y-8 relative">
      {/* Background Blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl -z-10" />

      {/* Header Section */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-primary tracking-tight">User Management</h1>
          <p className="text-secondary font-medium mt-1">Oversee library members, staff roles, and account permissions.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="primary" className="rounded-xl px-6 shadow-lg shadow-primary/20 h-11">
            <UserPlus size={18} className="mr-2" />
            Invite New User
          </Button>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <Card className="p-4 rounded-2xl border-none shadow-xl shadow-blue-900/5 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-end">
          <div className="lg:col-span-2">
            <Input 
              placeholder="Search by name or email..." 
              className="h-11"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target ? e.target.value : e)}
              startContent={<Search size={18} className="text-secondary" />}
            />
          </div>
          <div>
            <Select 
              options={[
                { label: 'All Roles', value: 'all' },
                { label: 'Administrator', value: 'Administrator' },
                { label: 'Librarian', value: 'Librarian' },
                { label: 'Member', value: 'Member' },
              ]} 
              value={selectedRole}
              onChange={(val) => setSelectedRole(val)}
              placeholder="Filter Role"
              className="h-11"
            />
          </div>
          <div>
            <Button variant="outline" className="w-full h-11 rounded-xl border-border/60 text-secondary gap-2">
              <Filter size={18} />
              Advanced
            </Button>
          </div>
        </div>
      </Card>

      {/* Users Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Table 
          columns={[
            { id: 'user', label: 'User Information' },
            { id: 'role', label: 'System Role' },
            { id: 'status', label: 'Account Status' },
            { id: 'joined', label: 'Join Date' },
            { id: 'actions', label: 'Actions' },
          ]}
          data={users}
          loading={loading}
          renderCell={(item, colId) => {
            if (colId === 'user') {
              return (
                <div className="flex items-center gap-3 py-1">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-primary font-bold text-xs shrink-0 border border-border/30 shadow-sm">
                    {item.name?.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-primary leading-tight">{item.name}</span>
                    <span className="text-[10px] text-secondary font-medium flex items-center gap-1">
                      <Mail size={10} />
                      {item.email}
                    </span>
                  </div>
                </div>
              );
            }
            if (colId === 'role') {
              return (
                <Badge variant="secondary" className="text-[10px] px-2.5 py-1 rounded-lg font-bold gap-1.5 uppercase">
                  <Shield size={12} className={item.role === 'Administrator' ? 'text-rose-500' : 'text-accent'} />
                  {item.role}
                </Badge>
              );
            }
            if (colId === 'status') {
              const isActive = item.status === 'active';
              return (
                <Badge 
                  variant={isActive ? 'primary' : 'danger'} 
                  className={`text-[10px] px-2.5 py-1 rounded-lg font-bold gap-1.5 uppercase ${isActive ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                  {item.status}
                </Badge>
              );
            }
            if (colId === 'joined') {
              return (
                <div className="flex items-center gap-2 text-secondary">
                  <Calendar size={14} className="opacity-50" />
                  <span className="text-xs font-medium">{new Date(item.created_at).toLocaleDateString()}</span>
                </div>
              );
            }
            if (colId === 'actions') {
              return (
                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" 
                    isIconOnly 
                    size="sm" 
                    className={item.status === 'active' ? "text-secondary hover:text-rose-500 border-none" : "text-emerald-500 border-none"}
                    onPress={() => toggleStatus(item.id)}
                    title={item.status === 'active' ? 'Suspend User' : 'Activate User'}
                  >
                    {item.status === 'active' ? <UserX size={16} /> : <UserCheck size={16} />}
                  </Button>
                </div>
              );
            }
            return item[colId];
          }}
        />
      </motion.div>

      {/* Footer Info */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 px-2">
        <p className="text-xs text-secondary font-medium">Showing 5 of 12,845 total registered users</p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-9 px-4 rounded-lg border-border/60 text-secondary" disabled>Previous</Button>
          <Button variant="outline" size="sm" className="h-9 px-4 rounded-lg border-border/60 text-primary font-bold">Next</Button>
        </div>
      </div>
    </div>
  );
}
