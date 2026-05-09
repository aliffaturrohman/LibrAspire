'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Send
} from 'lucide-react';
import { Input, Button, Separator } from '@heroui/react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'How It Works', href: '/#how-it-works' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
    ],
    services: [
      { name: 'Book Catalog', href: '/catalogue' },
      { name: 'Member Benefits', href: '/benefits' },
      { name: 'Library Locations', href: '/locations' },
      { name: 'Digital Archive', href: '/archive' },
    ],
    support: [
      { name: 'Help Center', href: '/help' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'FAQs', href: '/contact#faqs' },
      { name: 'Report Issue', href: '/report' },
    ]
  };

  return (
    <footer className="bg-surface border-t border-border pt-16 pb-8">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Logo & Info */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                 <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
              </div>
              <span className="text-xl font-bold text-primary tracking-tight">LibrAspire</span>
            </Link>
            <p className="text-secondary text-sm leading-relaxed max-w-sm">
              Empowering communities through digital access to knowledge. LibrAspire is your modern partner in library management and book discovery.
            </p>
            <div className="flex gap-4">
              {['FB', 'TW', 'IG', 'LI'].map((label, i) => (
                <button key={i} className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-50 text-secondary hover:bg-primary hover:text-white transition-all duration-300 shadow-sm text-[10px] font-bold">
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-bold text-primary text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-secondary text-sm hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold text-primary text-sm uppercase tracking-wider">Support</h4>
            <ul className="space-y-4">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-secondary text-sm hover:text-accent transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="font-bold text-primary text-sm uppercase tracking-wider">Newsletter</h4>
            <p className="text-secondary text-xs leading-relaxed">
              Subscribe to get latest book releases and library updates.
            </p>
            <div className="space-y-3">
              <Input 
                placeholder="Email address" 
                size="sm" 
                variant="bordered" 
                radius="xl"
                className="heroui-input-wrapper"
              />
              <Button className="w-full bg-primary text-white font-bold h-10 rounded-xl">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <Separator className="mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-secondary">
            &copy; {currentYear} LibrAspire System. All rights reserved. Built for modern libraries.
          </p>
          <div className="flex items-center gap-6 text-xs text-secondary">
            <span className="flex items-center gap-2">
              <span className="text-accent font-bold">@</span>
              support@libraspire.com
            </span>
            <span className="flex items-center gap-2">
              <span className="text-accent font-bold">#</span>
              Surabaya, Indonesia
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}