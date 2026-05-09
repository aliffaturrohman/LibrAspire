'use client';
import React from 'react';
import { Card } from '@/components/ui';
import { BarChart } from 'lucide-react';

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-primary">System Reports</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-12 flex flex-col items-center justify-center text-secondary">
          <BarChart size={48} className="mb-4 opacity-20" />
          <p className="font-bold">Monthly Loan Trends</p>
          <p className="text-xs">Data will be available soon.</p>
        </Card>
        <Card className="p-12 flex flex-col items-center justify-center text-secondary">
          <BarChart size={48} className="mb-4 opacity-20" />
          <p className="font-bold">Book Popularity</p>
          <p className="text-xs">Data will be available soon.</p>
        </Card>
      </div>
    </div>
  );
}
