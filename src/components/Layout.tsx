import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFloat from './WhatsAppFloat';
import MobileBookingFloat from './MobileBookingFloat';
import { syncLangForPath } from '@/i18n';

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    // Re-sync on every navigation, not just mount, so language state can
    // never drift out of sync with the URL as the user clicks around.
    syncLangForPath(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const updateFloatingActionVisibility = () => {
      document.body.classList.toggle('has-scrolled', window.scrollY >= 72);
    };

    updateFloatingActionVisibility();
    window.addEventListener('scroll', updateFloatingActionVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateFloatingActionVisibility);
      document.body.classList.remove('has-scrolled');
    };
  }, []);

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
      <MobileBookingFloat />
    </div>
  );
}
