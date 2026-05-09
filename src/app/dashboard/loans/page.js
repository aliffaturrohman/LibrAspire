'use client';

import React, { useState } from 'react';
import { 
  Card, 
  Badge, 
  Tabs,
  Button,
  EmptyState
} from '@/components/ui';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  History,
  RotateCcw,
  XCircle,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import loanService from '@/services/loanService';
import { useApi } from '@/hooks/useApi';
import { toast } from 'sonner';

export default function MyLoansPage() {
  const [activeTab, setActiveTab] = useState('all');
  const { data: loanResponse, loading, request: fetchLoans } = useApi(() => 
    loanService.getLoans({ status: activeTab !== 'all' ? activeTab : '' })
  );

  const loans = loanResponse?.data || [];

  React.useEffect(() => {
    fetchLoans();
  }, [activeTab]);

  const tabItems = [
    { id: 'all', label: 'All Loans', icon: History },
    { id: 'pending', label: 'Pending', icon: Clock },
    { id: 'borrowed', label: 'Borrowed', icon: Calendar },
    { id: 'overdue', label: 'Overdue', icon: AlertCircle },
    { id: 'returned', label: 'Returned', icon: CheckCircle2 },
  ];

  return (
    <div className="space-y-8 relative">
      {/* Background Blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl -z-10" />

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold text-primary tracking-tight">My Loans</h1>
          <p className="text-secondary font-medium">Manage your active loans, track due dates, and view history.</p>
        </div>
        <Button variant="outline" className="rounded-xl border-border/60 text-secondary gap-2 h-11">
          <FileText size={18} />
          Export History
        </Button>
      </div>

      {/* Loan Tabs */}
      <Tabs 
        items={tabItems.map(tab => ({
          ...tab,
          content: (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {loans.length > 0 ? (
                  loans.map((loan, idx) => (
                    <motion.div
                      key={loan.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2, delay: idx * 0.05 }}
                    >
                      <Card className="h-full overflow-hidden flex flex-col group border-border/40 hover:shadow-md transition-all duration-300">
                        <Card.Content className="p-0 flex flex-row">
                          <div className="w-32 sm:w-40 shrink-0 bg-slate-100 overflow-hidden aspect-[3/4]">
                            <img src={loan.book?.cover_image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                          </div>
                          <div className="p-5 flex flex-col flex-1">
                            <div className="mb-2">
                              <Badge 
                                variant={
                                  loan.status === 'borrowed' ? 'primary' : 
                                  loan.status === 'overdue' ? 'danger' : 
                                  loan.status === 'pending' ? 'warning' : 'secondary'
                                } 
                                className="text-[10px] px-2 uppercase"
                              >
                                {loan.status}
                              </Badge>
                            </div>
                            <h3 className="text-sm sm:text-base font-bold text-primary mb-1 line-clamp-2">{loan.book?.title}</h3>
                            <p className="text-[10px] text-secondary font-medium mb-4">{loan.book?.author}</p>
                            
                            <div className="mt-auto space-y-2">
                              <div className="flex items-center gap-2 text-[10px] text-secondary">
                                <Calendar size={12} className="text-slate-400" />
                                <span>Due: <span className="text-primary font-bold">{new Date(loan.due_date).toLocaleDateString()}</span></span>
                              </div>
                              {loan.status === 'overdue' && (
                                <div className="flex items-center gap-2 text-[10px] text-rose-500 font-bold">
                                  <AlertCircle size={12} />
                                  <span>Fine: Rp {loan.fine?.toLocaleString() || '0'}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </Card.Content>
                        <div className="p-3 bg-slate-50/50 border-t border-border/40 flex gap-2">
                          {loan.status === 'borrowed' && (
                            <>
                              <Button variant="outline" className="flex-1 h-9 text-[10px] rounded-lg bg-white border-border/60">
                                <FileText size={12} className="mr-1" />
                                Return Code
                              </Button>
                              <Button variant="outline" className="flex-1 h-9 text-[10px] rounded-lg bg-white border-border/60">Extend</Button>
                            </>
                          )}
                          {loan.status === 'pending' && (
                            <Button variant="outline" className="w-full h-9 text-xs rounded-lg text-rose-500 hover:bg-rose-50 border-rose-100 flex items-center justify-center gap-2">
                              <XCircle size={14} />
                              Cancel Request
                            </Button>
                          )}
                        </div>
                      </Card>
                    </motion.div>
                  ))
                ) : (
                  <div className="col-span-full">
                    <EmptyState 
                      title={`No ${activeTab === 'all' ? '' : activeTab} loans found`}
                      description={`You don't have any ${activeTab === 'all' ? 'active' : activeTab} loans at the moment.`}
                      icon={History}
                      actionLabel="Browse Catalog"
                      onAction={() => window.location.href = '/dashboard/catalogue'}
                    />
                  </div>
                )}
              </AnimatePresence>
            </div>
          )
        }))}
        selectedKey={activeTab}
        onSelectionChange={setActiveTab}
      />
    </div>
  );
}
