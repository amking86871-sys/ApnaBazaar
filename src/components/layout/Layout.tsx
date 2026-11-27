import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ToastContainer } from '../common/ToastContainer';
import { BottomNav } from './BottomNav';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF7] text-[#18181B]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <BottomNav />
      <ToastContainer />
    </div>
  );
}
