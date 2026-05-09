'use client';

import React from 'react';
import { Modal as HeroModal } from '@heroui/react';
import { X } from 'lucide-react';

/**
 * Reusable Modal component for LibraAspire
 * Wraps HeroUI v3 Modal compound components
 */
const Modal = ({ 
  trigger, 
  title, 
  children, 
  footer, 
  isOpen, 
  onOpenChange,
  size = 'md',
  className = '',
  ...props 
}) => {
  return (
    <HeroModal isOpen={isOpen} onOpenChange={onOpenChange} {...props}>
      {trigger && <HeroModal.Trigger>{trigger}</HeroModal.Trigger>}
      <HeroModal.Backdrop variant="blur">
        <HeroModal.Container size={size} className={className}>
          <HeroModal.Dialog className="bg-surface rounded-2xl shadow-2xl overflow-hidden border border-border">
            {({close}) => (
              <>
                <HeroModal.CloseTrigger className="absolute right-4 top-4 p-2 rounded-full hover:bg-slate-50 transition-colors z-10">
                  <X size={18} className="text-secondary" />
                </HeroModal.CloseTrigger>
                
                {title && (
                  <HeroModal.Header className="px-6 pt-6 pb-2 border-b border-border/50">
                    <HeroModal.Heading className="text-xl font-bold text-primary">{title}</HeroModal.Heading>
                  </HeroModal.Header>
                )}
                
                <HeroModal.Body className="p-6">
                  {children}
                </HeroModal.Body>
                
                {footer && (
                  <HeroModal.Footer className="px-6 py-4 border-t border-border/50 bg-slate-50/30">
                    {footer}
                  </HeroModal.Footer>
                )}
              </>
            )}
          </HeroModal.Dialog>
        </HeroModal.Container>
      </HeroModal.Backdrop>
    </HeroModal>
  );
};

// Attach subcomponents
Modal.Trigger = HeroModal.Trigger;
Modal.Backdrop = HeroModal.Backdrop;
Modal.Container = HeroModal.Container;
Modal.Dialog = HeroModal.Dialog;
Modal.CloseTrigger = HeroModal.CloseTrigger;
Modal.Header = HeroModal.Header;
Modal.Icon = HeroModal.Icon;
Modal.Heading = HeroModal.Heading;
Modal.Body = HeroModal.Body;
Modal.Footer = HeroModal.Footer;

export { Modal };
