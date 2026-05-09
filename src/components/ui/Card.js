'use client';

import React from 'react';
import { Card as HeroCard } from '@heroui/react';

/**
 * Reusable Card component for LibraAspire
 * Uses HeroUI v3 Card.Content pattern
 */
const Card = ({ 
  children, 
  title, 
  description, 
  footer, 
  className = '',
  contentClassName = '',
  ...props 
}) => {
  return (
    <HeroCard 
      className={`heroui-card border-none shadow-sm hover:shadow-md transition-shadow duration-300 ${className}`}
      {...props}
    >
      {(title || description) && (
        <HeroCard.Header className="flex flex-col items-start px-6 pt-6 pb-2">
          {title && <HeroCard.Title className="text-lg font-bold text-primary">{title}</HeroCard.Title>}
          {description && <HeroCard.Description className="text-sm text-secondary font-medium">{description}</HeroCard.Description>}
        </HeroCard.Header>
      )}
      <HeroCard.Content className={`px-6 py-4 ${contentClassName}`}>
        {children}
      </HeroCard.Content>
      {footer && (
        <HeroCard.Footer className="px-6 pb-6 pt-2">
          {footer}
        </HeroCard.Footer>
      )}
    </HeroCard>
  );
};

// Attach HeroUI subcomponents for compound pattern support
Card.Header = HeroCard.Header;
Card.Title = HeroCard.Title;
Card.Description = HeroCard.Description;
Card.Content = HeroCard.Content;
Card.Footer = HeroCard.Footer;

export { Card };
