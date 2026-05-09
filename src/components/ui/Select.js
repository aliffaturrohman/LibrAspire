'use client';

import React from 'react';
import { Select as HeroSelect, Label, ListBox, Description, FieldError } from '@heroui/react';
import { ChevronDown } from 'lucide-react';

/**
 * Reusable Select component for LibraAspire
 * Wraps HeroUI v3 Select compound components
 */
const Select = ({ 
  label, 
  placeholder = 'Select an option', 
  options = [], 
  description, 
  errorMessage, 
  isInvalid, 
  isRequired,
  name,
  className = '',
  onChange,
  value,
  ...props
}) => {
  return (
    <HeroSelect 
      name={name} 
      isRequired={isRequired} 
      isInvalid={isInvalid}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full ${className}`}
      {...props}
    >
      {label && <Label className="text-sm font-bold text-primary mb-2 block">{label}</Label>}
      <HeroSelect.Trigger className="heroui-input-wrapper flex items-center justify-between px-3 py-2 border rounded-xl bg-surface">
        <HeroSelect.Value className="text-sm font-medium" />
        <HeroSelect.Indicator>
          <ChevronDown size={16} className="text-secondary" />
        </HeroSelect.Indicator>
      </HeroSelect.Trigger>
      
      <HeroSelect.Popover className="bg-surface border border-border shadow-xl rounded-2xl overflow-hidden mt-1">
        <ListBox className="p-1">
          {options.map((opt) => (
            <ListBox.Item 
              key={opt.value} 
              id={opt.value} 
              textValue={opt.label}
              className="flex items-center px-3 py-2 rounded-lg text-sm cursor-pointer hover:bg-slate-50 data-[selected=true]:bg-primary data-[selected=true]:text-white transition-colors"
            >
              {opt.label}
              <ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </HeroSelect.Popover>

      {description && <Description className="text-xs text-secondary mt-1">{description}</Description>}
      {errorMessage && <FieldError className="text-xs text-danger mt-1 font-medium">{errorMessage}</FieldError>}
    </HeroSelect>
  );
};

// Attach subcomponents
Select.Trigger = HeroSelect.Trigger;
Select.Value = HeroSelect.Value;
Select.Indicator = HeroSelect.Indicator;
Select.Popover = HeroSelect.Popover;

export { Select };
