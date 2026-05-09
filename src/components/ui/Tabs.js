'use client';

import React from 'react';
import { Tabs as HeroTabs } from '@heroui/react';

/**
 * Reusable Tabs component for LibraAspire
 * Wraps HeroUI v3 Tabs compound components
 */
const Tabs = ({ 
  items = [], 
  selectedKey, 
  onSelectionChange,
  ariaLabel = 'Options',
  variant = 'primary',
  className = '',
  ...props 
}) => {
  return (
    <HeroTabs 
      selectedKey={selectedKey} 
      onSelectionChange={onSelectionChange}
      variant={variant}
      className={`w-full ${className}`}
      {...props}
    >
      <HeroTabs.ListContainer className="bg-slate-50/50 p-1 rounded-xl border border-border/50">
        <HeroTabs.List aria-label={ariaLabel} className="flex gap-1">
          {items.map((item, idx) => (
            <HeroTabs.Tab 
              key={item.id} 
              id={item.id}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all data-[selected=true]:bg-white data-[selected=true]:text-primary data-[selected=true]:shadow-sm text-secondary hover:text-primary"
            >
              {idx > 0 && <HeroTabs.Separator className="h-4 w-px bg-border/50 mr-1" />}
              {item.icon && <item.icon size={16} />}
              {item.label}
              <HeroTabs.Indicator className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            </HeroTabs.Tab>
          ))}
        </HeroTabs.List>
      </HeroTabs.ListContainer>
      
      {items.map((item) => (
        <HeroTabs.Panel key={item.id} id={item.id} className="pt-6">
          {item.content}
        </HeroTabs.Panel>
      ))}
    </HeroTabs>
  );
};

// Attach subcomponents
Tabs.ListContainer = HeroTabs.ListContainer;
Tabs.List = HeroTabs.List;
Tabs.Tab = HeroTabs.Tab;
Tabs.Indicator = HeroTabs.Indicator;
Tabs.Separator = HeroTabs.Separator;
Tabs.Panel = HeroTabs.Panel;

export { Tabs };
