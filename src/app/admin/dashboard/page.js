'use client';

import React from 'react';
import {
  Card,
  Button,
  Badge,
  Table,
} from '@/components/ui';
import {
  ArrowUpRight,
  Users,
  BookCopy,
  Clock,
  CheckCircle2,
  TrendingUp,
  Activity,
  Calendar,
  Search,
  Settings,
  ShieldCheck,
  Book,
  BookOpen
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import dashboardService from '@/services/dashboardService';
import { useApi } from '@/hooks/useApi';

export default function AdminDashboardPage() {
  const { data, loading } = useApi(dashboardService.getStats);

  const stats = [
    { name: 'Total Books', value: data?.stats?.total_books || 0, icon: Book, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+12%' },
    { name: 'Active Loans', value: data?.stats?.active_loans || 0, icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-50', trend: '+5%' },
    { name: 'Pending Approvals', value: data?.stats?.pending_loans || 0, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', trend: 'Needs action' },
    { name: 'Total Users', value: data?.stats?.total_users || 0, icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '+18%' },
  ];

  const recentActivities = data?.recent_loans || [];

  const systemActivities = [
    { id: 1, type: 'user', title: 'New member registered', time: '5 mins ago', icon: Users },
    { id: 2, type: 'book', title: 'Added 5 new books to Science', time: '1 hour ago', icon: BookCopy },
    { id: 3, type: 'system', title: 'Database backup completed', time: '4 hours ago', icon: ShieldCheck },
  ];

  return (
    <div className="space-y-10 relative">
      {/* Background Blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl -z-10" />
      <div className="absolute top-1/2 -left-20 w-64 h-64 bg-slate-50/50 rounded-full blur-3xl -z-10" />

      {/* Welcome Section */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-extrabold text-primary tracking-tight">Admin Console</h1>
          <p className="text-secondary font-medium mt-1">Monitor library metrics and manage operational workflows.</p>
        </motion.div>

        <div className="flex items-center gap-3">
          <Button variant="primary" className="rounded-xl px-6 shadow-lg shadow-primary/20">
            System Reports
            <ArrowUpRight size={18} className="ml-2" />
          </Button>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
          >
            <Card className="hover:shadow-md transition-all duration-300 border-none group">
              <Card.Content className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color} transition-transform group-hover:scale-110 duration-300`}>
                    <stat.icon size={24} />
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                    <TrendingUp size={12} />
                    {stat.trend}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-secondary uppercase tracking-wider">{stat.name}</h3>
                  <p className="text-3xl font-black text-primary mt-1">{stat.value}</p>
                </div>
              </Card.Content>
            </Card>
          </motion.div>
        ))}
      </section>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Left: Recent Loans Table */}
        <section className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-primary flex items-center gap-2">
              <Calendar size={22} className="text-accent" />
              Recent Loan Requests
            </h2>
            <Link href="/admin/loans">
              <Button variant="ghost" size="sm" className="text-xs font-bold text-accent border-none">View All</Button>
            </Link>
          </div>

          <Table
            columns={[
              { id: 'user', label: 'User' },
              { id: 'book', label: 'Book' },
              { id: 'status', label: 'Status' },
              { id: 'date', label: 'Date' },
            ]}
            data={recentActivities}
            loading={loading}
            renderCell={(item, colId) => {
              if (colId === 'user') return <span className="font-bold">{item.user?.name}</span>;
              if (colId === 'book') return <span className="text-secondary">{item.book?.title}</span>;
              if (colId === 'status') {
                const variants = { borrowed: 'primary', pending: 'secondary', overdue: 'danger', returned: 'success' };
                return <Badge variant={variants[item.status] || 'secondary'} className="text-[10px] uppercase">{item.status}</Badge>;
              }
              if (colId === 'date') return new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
              return item[colId];
            }}
          />

          {/* Management Shortcuts */}
          <div className="pt-8">
            <h2 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
              <Settings size={22} className="text-slate-400" />
              Management Center
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: "User Management", desc: "Oversee 12.8k active members", icon: Users, color: "bg-blue-500" },
                { title: "Book Catalog", desc: "Manage 45.2k library assets", icon: BookCopy, color: "bg-emerald-500" },
              ].map((item, i) => (
                <Card key={i} className="flex flex-row p-0 overflow-hidden group border-border/40">
                  <div className={`w-2 shrink-0 ${item.color}`} />
                  <div className="p-5 flex flex-col justify-center flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-bold text-primary">{item.title}</h4>
                      <item.icon size={16} className="text-secondary" />
                    </div>
                    <p className="text-xs text-secondary font-medium mb-4">{item.desc}</p>
                    <Button variant="outline" size="sm" className="h-8 text-[10px] w-fit rounded-lg border-border/60">Configure</Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Right: System Activity & Quick Actions */}
        <section className="lg:col-span-4 space-y-8">
          <div>
            <h2 className="text-xl font-bold text-primary mb-6">System Activity</h2>
            <Card className="rounded-3xl border-border/40 bg-white/50 backdrop-blur-sm shadow-sm">
              <Card.Content className="p-6 space-y-6">
                {systemActivities.map((act, idx) => (
                  <div key={act.id} className="flex gap-4 relative group">
                    {idx < systemActivities.length - 1 && (
                      <div className="absolute left-[19px] top-10 bottom-0 w-px bg-border group-last:hidden" />
                    )}
                    <div className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center bg-slate-100 text-secondary group-hover:bg-primary group-hover:text-white transition-colors duration-300 z-10 shadow-sm`}>
                      <act.icon size={18} />
                    </div>
                    <div className="flex flex-col pt-0.5">
                      <p className="text-sm font-bold text-primary">{act.title}</p>
                      <p className="text-xs text-secondary font-medium">{act.time}</p>
                    </div>
                  </div>
                ))}
              </Card.Content>
            </Card>
          </div>

          <Card className="bg-slate-900 text-white border-none rounded-[2rem] p-8 relative overflow-hidden shadow-xl shadow-blue-900/20">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Activity size={120} />
            </div>
            <div className="relative z-10 space-y-4">
              <h3 className="text-xl font-extrabold leading-tight">Operational Support</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Need technical assistance with the library management system or database?
              </p>
              <Button variant="secondary" className="w-full h-12 rounded-xl font-bold bg-white text-slate-900 hover:bg-slate-100 shadow-lg shadow-black/10">
                Contact Developer
              </Button>
            </div>
          </Card>
        </section>

      </div>
    </div>
  );
}
