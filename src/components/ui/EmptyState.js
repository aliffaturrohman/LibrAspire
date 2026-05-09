'use client';

import React from 'react';
import { Button } from './Button';

/**
 * Reusable Empty State component for LibraAspire
 * Used when data is missing or lists are empty
 */
export const EmptyState = ({ 
  title = 'No data available', 
  description = 'There are currently no items to display in this section.',
  icon: Icon,
  actionLabel,
  onAction,
  className = '' 
}) => {
  return (
    <div className={`flex flex-col items-center justify-center text-center p-12 heroui-card bg-surface rounded-2xl border border-dashed border-border/60 ${className}`}>
      {Icon && (
        <div className="p-4 bg-slate-50 text-secondary rounded-full mb-4">
          <Icon size={40} />
        </div>
      )}
      <h3 className="text-xl font-bold text-primary mb-2">{title}</h3>
      <p className="text-sm text-secondary max-w-sm mb-6 leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button onPress={onAction} variant="primary">
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
