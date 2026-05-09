"use client";
import { Toaster } from 'sonner';

// Note: In HeroUI v3, HeroUIProvider is no longer required.
// We keep this file as a wrapper for future providers (Auth, Theme, etc.)
export function Providers({ children }) {
  return (
    <>
      <Toaster position="top-right" richColors />
      {children}
    </>
  );
}
