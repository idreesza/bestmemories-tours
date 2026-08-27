import { Link, useLocation } from 'react-router';
import { useTranslation } from '@/hooks/useTranslation';
import { getBasePath, getLocalizedPath, isLocalizedBasePath } from '@/i18n';

export default function MobileBookingFloat() {
  const { t, lang } = useTranslation();
  const location = useLocation();
  const bookingPath = isLocalizedBasePath('/booking')
    ? getLocalizedPath('/booking', lang)
    : '/booking';

  // Do not cover the booking form itself.
  if (getBasePath(location.pathname) === '/booking') return null;

  return (
    <>
      <Link
        to={bookingPath}
        className="xl:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-2rem)] max-w-sm py-3.5 bg-gradient-to-r from-[#38b6ff] to-[#a34af0] text-white text-center font-bold rounded-full mobile-book-glow"
      >
        {t('nav_book_now')}
      </Link>
      <style>{`
        @keyframes mobile-book-glow {
          0%, 100% { box-shadow: 0 0 12px rgba(56,182,255,.55), 0 0 24px rgba(163,74,240,.35); }
          50% { box-shadow: 0 0 22px rgba(56,182,255,.9), 0 0 42px rgba(163,74,240,.7); }
        }
        .mobile-book-glow { animation: mobile-book-glow 1.7s ease-in-out infinite; }
      `}</style>
    </>
  );
}