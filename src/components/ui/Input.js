'use client';

import React from 'react';
import { TextField, Label, Input as HeroInput, Description, FieldError } from '@heroui/react';

/**
 * Reusable Input component for LibraAspire
 * Wraps HeroUI v3 TextField compound components
 */
export const Input = ({ 
  label, 
  placeholder, 
  description, 
  errorMessage, 
  isInvalid, 
  isRequired,
  name,
  type = 'text',
  className = '',
  wrapperClassName = '',
  ...props
}) => {
  return (
    <TextField 
      name={name} 
      type={type} 
      isInvalid={isInvalid} 
      isRequired={isRequired}
      className={`w-full ${wrapperClassName}`}
      {...props}
    >
      {label && <Label className="text-sm font-bold text-primary mb-2 block">{label}</Label>}
      <HeroInput 
        name={name}
        placeholder={placeholder} 
        className={`heroui-input-wrapper w-full ${className}`}
        onChange={props.onChange}
        value={props.value}
      />
      {description && <Description className="text-xs text-secondary mt-1">{description}</Description>}
      {errorMessage && <FieldError className="text-xs text-danger mt-1 font-medium">{errorMessage}</FieldError>}
    </TextField>
  );
};
