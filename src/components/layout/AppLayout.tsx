import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { CompareDock } from '../../features/compare/components/CompareDock';
import { useScrollToTop } from '../../hooks/useScrollToTop';

export const AppLayout: React.FC = () => {
  useScrollToTop();

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header />
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      <CompareDock />
      <Footer />
    </div>
  );
};
