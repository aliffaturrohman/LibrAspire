'use client';

import React from 'react';
import { Button as HeroButton } from '@heroui/react';

/**
 * Reusable Button component for LibraAspire
 * Following HeroUI v3 standards with design system tokens
 */
export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  onPress,
  ...props 
}) => {
  return (
    <HeroButton
      variant={variant}
      size={size}
      onPress={onPress}
      className={`font-bold rounded-xl transition-all duration-200 active:scale-95 shadow-sm hover:shadow-md ${className}`}
      {...props}
    >
      {children}
    </HeroButton>
  );
};
