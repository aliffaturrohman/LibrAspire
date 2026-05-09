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
  BookOpen, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  Bookmark,
  Calendar,
  Search
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import authService from '@/services/authService';
import loanService from '@/services/loanService';
import bookService from '@/services/bookService';
import { useApi } from '@/hooks/useApi';

export default function DashboardPage() {
  const user = authService.getCurrentUser();
  const { data: loanResponse, loading: loansLoading } = useApi(() => loanService.getLoans({ limit: 5 }));
  const { data: recResponse } = useApi(() => bookService.getBooks({ limit: 2 }));

  const currentLoans = loanResponse?.data || [];
  const recommended = recResponse?.data || [];

  const activities = [
    { id: 1, title: 'Book Borrowed: The Quantum Frontier', time: '2 hours ago', icon: Bookmark },
    { id: 2, title: 'Account Verified: Member Access', time: '1 day ago', icon: CheckCircle2 },
    { id: 3, title: 'Joined LibrAspire community', time: '2 days ago', icon: Sparkles },
  ];

  const stats = [
    { name: 'Active Loans', value: currentLoans.filter(l => l.status === 'borrowed').length, icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50', trend: 'Current' },
    { name: 'Pending', value: currentLoans.filter(l => l.status === 'pending').length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', trend: 'Wait approval' },
    { name: 'Returned', value: user?.total_reads || '0', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: 'Lifetime' },
    { name: 'Overdue', value: currentLoans.filter(l => l.status === 'overdue').length, icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-50', trend: 'Action needed' },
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
          <h1 className="text-3xl font-extrabold text-primary tracking-tight">Welcome back, {user?.name.split(' ')[0]}! 👋</h1>
          <p className="text-secondary font-medium mt-1">You have {currentLoans.length} active items. Happy reading!</p>
        </motion.div>
        
        <div className="flex items-center gap-3">
          <Link href="/catalogue">
            <Button variant="primary" className="rounded-xl px-6 shadow-lg shadow-primary/20">
              Browse Catalog
              <ArrowUpRight size={18} className="ml-2" />
            </Button>
          </Link>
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
        
        {/* Left: Loans Table */}
        <section className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-primary flex items-center gap-2">
              <Calendar size={22} className="text-accent" />
              Current Loans
            </h2>
            <Link href="/loans">
              <Button variant="ghost" size="sm" className="text-xs font-bold text-accent border-none">View All</Button>
            </Link>
          </div>

          <Table 
            columns={[
              { id: 'title', label: 'Book Title' },
              { id: 'due_date', label: 'Due Date' },
              { id: 'status', label: 'Status' },
            ]}
            data={currentLoans}
            loading={loansLoading}
            renderCell={(item, colId) => {
              if (colId === 'status') {
                return (
                  <Badge variant={item.status === 'borrowed' ? 'primary' : 'secondary'} className="text-[10px] uppercase">
                    {item.status}
                  </Badge>
                );
              }
              if (colId === 'title') {
                return (
                  <div className="flex flex-col">
                    <span className="font-bold">{item.book?.title}</span>
                    <span className="text-[10px] text-secondary">{item.book?.author}</span>
                  </div>
                );
              }
              if (colId === 'due_date') {
                return new Date(item.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
              }
              return item[colId];
            }}
          />

          {/* Recommended Horizontal */}
          <div className="pt-8">
            <h2 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
              <Sparkles size={22} className="text-amber-500" />
              Recommended for You
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {recommended.map((book) => (
                <Card key={book.id} className="flex flex-row p-0 overflow-hidden group border-border/40">
                  <div className="w-24 shrink-0 bg-slate-100 overflow-hidden">
                    <img src={book.cover_image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-4 flex flex-col justify-center">
                    <span className="text-[10px] font-bold text-accent uppercase tracking-widest mb-1">{book.category?.name}</span>
                    <h4 className="text-sm font-bold text-primary line-clamp-1">{book.title}</h4>
                    <p className="text-xs text-secondary font-medium mb-3">{book.author}</p>
                    <Link href={`/book/${book.id}`}>
                      <Button variant="outline" size="sm" className="h-8 text-[10px] w-fit rounded-lg">View Details</Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Right: Activity & Quick Links */}
        <section className="lg:col-span-4 space-y-8">
          <div>
            <h2 className="text-xl font-bold text-primary mb-6">Recent Activity</h2>
            <Card className="rounded-3xl border-border/40 bg-white/50 backdrop-blur-sm shadow-sm">
              <Card.Content className="p-6 space-y-6">
                {activities.map((act, idx) => (
                  <div key={act.id} className="flex gap-4 relative group">
                    {idx < activities.length - 1 && (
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

          <Card className="bg-primary text-white border-none rounded-[2rem] p-8 relative overflow-hidden shadow-xl shadow-primary/20">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Search size={120} />
            </div>
            <div className="relative z-10 space-y-4">
              <h3 className="text-xl font-extrabold leading-tight">Need academic assistance?</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Connect with our expert librarians to help you find research papers and specialized journals.
              </p>
              <Button variant="secondary" className="w-full h-12 rounded-xl font-bold shadow-lg shadow-black/10">
                Contact Librarian
              </Button>
            </div>
          </Card>
        </section>

      </div>
    </div>
  );
}

// Sparkles icon for recommendation section
function Sparkles({ size, className }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="m5 3 1 1" />
      <path d="m19 3-1 1" />
      <path d="m5 21 1-1" />
      <path d="m19 21-1-1" />
    </svg>
  );
}
