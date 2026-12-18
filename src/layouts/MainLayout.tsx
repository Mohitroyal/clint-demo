import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '../components/Header/Header';
import { Navigation } from '../components/Navigation/Navigation';
import { BreakingNews } from '../components/BreakingNews/BreakingNews';
import { Footer } from '../components/Footer/Footer';

export function MainLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
      />
      <Navigation
        isMobileMenuOpen={isMobileMenuOpen}
        onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
      />
      <BreakingNews />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
