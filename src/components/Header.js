'use client';
import { Button } from '@heroui/react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import authService from '@/services/authService';
import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(authService.getCurrentUser());
  }, []);

  const handleLogout = async () => {
    try {
      await authService.logout();
      setUser(null);
      toast.success('Logged out successfully');
      router.push('/login');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Catalog', path: '/catalogue' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="bg-surface shadow-sm sticky top-0 z-50 pt-4">
      <div className="container max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center pb-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm rotate-45"></div>
            </div>
            <h1 className="text-[1.5rem] font-bold text-primary tracking-tight">LibrAspire</h1>
          </Link>

          {/* Navigation Dinamis */}
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            {navItems.map((item) => {
              const isActive = pathname === item.path;

              return (
                <Link
                  key={item.name}
                  href={item.path}
                  className={`transition-all duration-200 hover:text-primary relative pb-1 ${isActive
                    ? "text-primary font-bold after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-primary"
                    : "text-secondary"
                    }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Auth Buttons */}
          <div className="flex gap-3">
            {user ? (
              <>
                <Link href={user.role === 'Administrator' ? '/admin/dashboard' : '/dashboard'}>
                  <Button
                    variant="outline"
                    className="px-5 py-2 rounded-full font-bold text-xs text-primary hover:bg-background h-9 border-primary/20"
                  >
                    Dashboard
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  onPress={handleLogout}
                  className="px-5 py-2 rounded-full font-bold text-xs text-secondary hover:text-rose-500 h-9 border-none"
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button
                    variant="outline"
                    className="px-5 py-2 rounded-full font-bold text-xs text-secondary hover:bg-background h-9 border-border"
                  >
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button
                    variant="primary"
                    className="px-5 py-2 rounded-full font-bold text-xs text-white h-9 shadow-md hover:shadow-lg"
                  >
                    Register
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
        <hr className="border-t border-border/50" />
      </div>
    </header>
  );
}