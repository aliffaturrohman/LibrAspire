'use client';

import React, { use } from 'react';
import { 
  Card, 
  Badge, 
  Button, 
} from '@/components/ui';
import { 
  ArrowLeft, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  AlertCircle, 
  BookOpen,
  Info,
  History,
  Download,
  MessageSquare
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function LoanDetailPage({ params }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;

  // Mock Loan Data
  const loan = {
    id: id,
    book: {
      title: "The Quantum Frontier",
      author: "Dr. Arvind Sharma",
      isbn: "978-3-16-148410-0",
      image: "https://placehold.co/400x600/1e293b/white?text=Quantum"
    },
    status: "Borrowed",
    borrowDate: "May 01, 2026",
    dueDate: "May 15, 2026",
    returnDate: null,
    fine: 0,
    timeline: [
      { status: "Requested", date: "Apr 28, 2026", time: "10:30 AM", completed: true },
      { status: "Approved", date: "Apr 28, 2026", time: "02:15 PM", completed: true },
      { status: "Ready to Pick Up", date: "Apr 29, 2026", time: "09:00 AM", completed: true },
      { status: "Borrowed", date: "May 01, 2026", time: "11:45 AM", completed: true },
      { status: "Return Process", date: "Pending", time: "-", completed: false },
    ]
  };

  const currentStatusIndex = loan.timeline.findIndex(t => !t.completed) - 1;

  return (
    <div className="space-y-8 relative">
      {/* Background Decorative Blobs */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-50/50 rounded-full blur-3xl -z-10" />

      {/* Header & Back */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/loans">
            <Button variant="ghost" size="sm" isIconOnly className="rounded-full border-border">
              <ArrowLeft size={18} />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-extrabold text-primary tracking-tight">Loan Details</h1>
            <p className="text-xs text-secondary font-medium">ID: #{id} &bull; Transaction Details</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="h-10 text-xs gap-2 border-border/60">
            <Download size={16} />
            Download Receipt
          </Button>
          <Button variant="primary" size="sm" className="h-10 text-xs px-6 shadow-lg shadow-primary/20">
            Return Book
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Timeline & Progress */}
        <section className="lg:col-span-7 space-y-8">
          <Card className="p-8 rounded-3xl border-none shadow-sm bg-white overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <History size={120} />
            </div>
            
            <h2 className="text-lg font-bold text-primary mb-10 flex items-center gap-2">
              <Clock size={20} className="text-accent" />
              Loan Lifecycle
            </h2>

            <div className="space-y-8 relative">
              {loan.timeline.map((item, idx) => (
                <div key={idx} className="flex gap-6 relative group">
                  {idx < loan.timeline.length - 1 && (
                    <div className={`absolute left-[15px] top-8 bottom-0 w-1 ${item.completed && loan.timeline[idx+1].completed ? 'bg-accent' : 'bg-slate-100'}`} />
                  )}
                  
                  <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center z-10 transition-all duration-300 ${item.completed ? 'bg-accent text-white scale-110 shadow-lg shadow-accent/20' : 'bg-slate-100 text-slate-300'}`}>
                    {item.completed ? <CheckCircle2 size={16} /> : <div className="w-2 h-2 rounded-full bg-current" />}
                  </div>

                  <div className="flex flex-col flex-1 pb-4">
                    <div className="flex items-center justify-between">
                      <h4 className={`text-sm font-bold transition-colors ${item.completed ? 'text-primary' : 'text-slate-400'}`}>
                        {item.status}
                      </h4>
                      <span className="text-[10px] font-bold text-secondary">{item.date}</span>
                    </div>
                    {item.completed && <p className="text-xs text-secondary mt-0.5">Processed on {item.time}</p>}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="p-6 rounded-2xl bg-emerald-50/50 border-emerald-100 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">Due Date</p>
                  <p className="text-lg font-black text-primary">{loan.dueDate}</p>
                  <p className="text-xs text-emerald-700 font-medium mt-1">8 days remaining</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 rounded-2xl bg-amber-50/50 border-amber-100 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-100 text-amber-600 rounded-xl">
                  <AlertCircle size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mb-1">Fine Accrued</p>
                  <p className="text-lg font-black text-primary">Rp {loan.fine.toLocaleString()}</p>
                  <p className="text-xs text-amber-700 font-medium mt-1">No penalties yet</p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Right Column: Book Summary & Support */}
        <section className="lg:col-span-5 space-y-8">
          <Card className="p-0 overflow-hidden border-border/40 rounded-[2rem] shadow-sm bg-white">
            <div className="p-8 space-y-6">
              <h2 className="text-lg font-bold text-primary flex items-center gap-2">
                <BookOpen size={20} className="text-accent" />
                Book Information
              </h2>
              
              <div className="flex gap-6">
                <div className="w-24 shrink-0 aspect-[3/4] rounded-xl overflow-hidden bg-slate-100 shadow-lg">
                  <img src={loan.book.image} className="w-full h-full object-cover" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-primary leading-tight">{loan.book.title}</h3>
                  <p className="text-xs text-secondary font-medium">{loan.book.author}</p>
                  <div className="pt-2">
                    <Badge variant="secondary" className="text-[10px]">ISBN: {loan.book.isbn}</Badge>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border/50">
                <div className="flex items-center justify-between py-2">
                  <span className="text-xs text-secondary font-medium">Borrowing Date</span>
                  <span className="text-xs font-bold text-primary">{loan.borrowDate}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-xs text-secondary font-medium">Expected Return</span>
                  <span className="text-xs font-bold text-primary">{loan.dueDate}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-xs text-secondary font-medium">Loan Status</span>
                  <Badge variant="primary" className="text-[10px]">{loan.status}</Badge>
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-slate-50 border-border/40 rounded-2xl p-6">
            <div className="flex gap-4">
              <div className="p-3 bg-white text-secondary rounded-xl shadow-sm h-fit">
                <Info size={24} />
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-primary">Extension Policy</h4>
                <p className="text-xs text-secondary leading-relaxed font-medium">
                  You can extend this loan once for an additional 7 days if the book is not reserved by others.
                </p>
                <Button variant="outline" size="sm" className="h-9 text-[10px] rounded-lg border-border/60 w-full">
                  Request Extension
                </Button>
              </div>
            </div>
          </Card>

          <div className="text-center">
            <p className="text-xs text-secondary font-medium mb-4">Having issues with this loan?</p>
            <Button variant="ghost" className="w-full text-accent font-bold gap-2 hover:bg-blue-50 border-none">
              <MessageSquare size={18} />
              Contact Library Support
            </Button>
          </div>
        </section>

      </div>
    </div>
  );
}
