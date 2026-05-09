'use client';

import React from 'react';
import { Chip } from '@heroui/react';

/**
 * Reusable Badge (Chip) component for LibraAspire
 * Standardized sizes and variants
 */
export const Badge = ({ 
  children, 
  variant = 'primary', 
  size = 'sm', 
  className = '',
  ...props 
}) => {
  return (
    <Chip
      variant={variant}
      size={size}
      className={`font-bold px-3 py-1 ${className}`}
      {...props}
    >
      {children}
    </Chip>
  );
};
