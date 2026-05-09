'use client';

import React from 'react';
import { Skeleton as HeroSkeleton } from '@heroui/react';

/**
 * Reusable Skeleton loader for LibraAspire
 * Standardized loading patterns
 */
export const Skeleton = ({ 
  className = '', 
  variant = 'default',
  ...props 
}) => {
  return (
    <HeroSkeleton 
      className={`bg-slate-200/50 rounded-xl ${className}`} 
      {...props} 
    />
  );
};

export const CardSkeleton = () => (
  <div className="heroui-card p-6 space-y-4 bg-surface rounded-2xl border border-border/40">
    <Skeleton className="h-8 w-3/4" />
    <Skeleton className="h-20 w-full" />
    <div className="flex gap-2">
      <Skeleton className="h-8 w-16" />
      <Skeleton className="h-8 w-16" />
    </div>
  </div>
);
