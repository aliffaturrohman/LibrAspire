'use client';

import React, { useState } from 'react';
import { 
  Table, 
  Button, 
  Badge, 
  Card,
  Input 
} from '@/components/ui';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search, 
  Filter, 
  User, 
  BookOpen,
  Calendar,
  ChevronRight,
  AlertCircle,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import loanService from '@/services/loanService';
import { useApi } from '@/hooks/useApi';
import { toast } from 'sonner';

export default function LoanApprovalPage() {
  const { data: loanResponse, loading, request: fetchLoans } = useApi(() => loanService.getLoans({ status: 'pending' }));
  
  const requests = loanResponse?.data || [];

  const handleAction = async (id, action) => {
    try {
      if (action === 'approve') {
        await loanService.approveLoan(id);
        toast.success('Loan request approved');
      } else {
        await loanService.rejectLoan(id);
        toast.success('Loan request rejected');
      }
      fetchLoans();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  return (
    <div className="space-y-8 relative">
      {/* Background Blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl -z-10" />

      {/* Header Section */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-primary tracking-tight">Loan Approvals</h1>
          <p className="text-secondary font-medium mt-1">Review and manage pending book loan requests from members.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <Badge variant="warning" className="px-4 py-2 rounded-full text-xs font-bold gap-2 shadow-sm">
            <Clock size={14} />
            {requests.length} Pending Requests
          </Badge>
        </div>
      </section>

      {/* Stats Quick View */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card className="p-6 rounded-2xl border-none shadow-sm bg-blue-50/50">
           <div className="flex items-center gap-4">
             <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
               <Calendar size={20} />
             </div>
             <div>
               <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Today's Requests</p>
               <p className="text-xl font-black text-primary">12 New</p>
             </div>
           </div>
        </Card>
        <Card className="p-6 rounded-2xl border-none shadow-sm bg-emerald-50/50">
           <div className="flex items-center gap-4">
             <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl">
               <CheckCircle size={20} />
             </div>
             <div>
               <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Approved Today</p>
               <p className="text-xl font-black text-primary">45 Total</p>
             </div>
           </div>
        </Card>
        <Card className="p-6 rounded-2xl border-none shadow-sm bg-amber-50/50">
           <div className="flex items-center gap-4">
             <div className="p-3 bg-amber-100 text-amber-600 rounded-xl">
               <AlertCircle size={20} />
             </div>
             <div>
               <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">Avg. Response Time</p>
               <p className="text-xl font-black text-primary">1.2 Hours</p>
             </div>
           </div>
        </Card>
      </div>

      {/* Main Table Section */}
      <Card className="rounded-[2rem] border-none shadow-xl shadow-blue-900/5 bg-white overflow-hidden">
        <div className="p-6 border-b border-border/40 flex flex-col sm:flex-row justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Input 
              placeholder="Search by member or book title..." 
              className="h-10 text-xs"
              startContent={<Search size={16} className="text-secondary" />}
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-10 text-xs gap-2 border-border/60">
              <Filter size={16} />
              Filter By Priority
            </Button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Table 
            columns={[
              { id: 'member', label: 'Member Information' },
              { id: 'book', label: 'Requested Asset' },
              { id: 'date', label: 'Request Date' },
              { id: 'actions', label: 'Approval Actions' },
            ]}
            data={requests}
            loading={loading}
            emptyContent="No pending requests at the moment."
            renderCell={(item, colId) => {
              if (colId === 'member') {
                return (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-primary font-bold text-xs shrink-0">
                      {item.user?.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-primary leading-tight">{item.user?.name}</span>
                      <span className="text-[10px] text-secondary font-medium">{item.user?.email}</span>
                    </div>
                  </div>
                );
              }
              if (colId === 'book') {
                return (
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 text-accent rounded-lg">
                      <BookOpen size={16} />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-primary leading-tight line-clamp-1">{item.book?.title}</span>
                      <span className="text-[10px] text-secondary font-medium">{item.book?.author}</span>
                    </div>
                  </div>
                );
              }
              if (colId === 'date') {
                const date = new Date(item.created_at);
                return (
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-primary">{date.toLocaleDateString()}</span>
                    <span className="text-[10px] text-secondary font-medium">{date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                );
              }
              if (colId === 'actions') {
                return (
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="primary" 
                      size="sm" 
                      className="h-9 px-4 rounded-xl text-[10px] font-bold bg-emerald-600 hover:bg-emerald-700 border-none shadow-lg shadow-emerald-900/10 gap-2"
                      onPress={() => handleAction(item.id, 'approve')}
                    >
                      <CheckCircle size={14} />
                      Approve
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-9 px-4 rounded-xl text-[10px] font-bold border-border/60 text-secondary hover:text-rose-600 hover:bg-rose-50 transition-all gap-2"
                      onPress={() => handleAction(item.id, 'reject')}
                    >
                      <XCircle size={14} />
                      Reject
                    </Button>
                  </div>
                );
              }
              return item[colId];
            }}
          />
        </motion.div>
      </Card>

      {/* Footer Info */}
      <div className="flex items-center justify-between px-6 py-4 bg-slate-50 rounded-2xl border border-border/40">
        <div className="flex items-center gap-3 text-secondary">
          <Info size={18} className="text-accent" />
          <p className="text-xs font-medium italic">Approved loans will automatically trigger a notification to the member for book pickup.</p>
        </div>
        <Button variant="ghost" size="sm" className="text-xs font-bold text-primary hover:bg-white border-none">
          Approval Guidelines
          <ChevronRight size={16} className="ml-1" />
        </Button>
      </div>
    </div>
  );
}
