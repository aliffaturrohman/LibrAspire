'use client';
import { Button } from '@heroui/react';
import { usePathname } from 'next/navigation';
import Link from 'next/link'; // Gunakan Link agar navigasi cepat (SPA)

export default function Header() {
  const pathname = usePathname();

  // Definisi menu navigasi agar mudah dikelola
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Catalog', path: '/catalogue' }, // Sesuaikan dengan folder kamu
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="bg-card-bg shadow-sm sticky top-0 z-50 pt-4">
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
              // Cek apakah path saat ini sama dengan path menu
              const isActive = pathname === item.path;
              
              return (
                <Link 
                  key={item.name} 
                  href={item.path} 
                  className={`transition-all duration-200 hover:text-primary relative pb-1 ${
                    isActive 
                    ? "text-primary font-bold after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-0.5 after:bg-primary" 
                    : "text-text-secondary"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Auth Buttons */}
          <div className="flex gap-3">
            <Button 
              variant="bordered"
              className="px-5 py-2 rounded-full font-bold text-xs border-border-color text-secondary hover:bg-bg-light h-9"
            >
              Login
            </Button>
            <Button 
              className="px-5 py-2 rounded-full font-bold text-xs bg-primary text-white hover:bg-secondary transition-all h-9 shadow-md hover:shadow-lg"
            >
              Register
            </Button>
          </div>
        </div>
        <hr className="border-t border-border-color/50" />
      </div>
    </header>
  );
}