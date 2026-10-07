import { Link, useLocation } from 'react-router';
import { useTranslation } from '@/hooks/useTranslation';
import { getBasePath, getLocalizedPath, isLocalizedBasePath } from '@/i18n';

export default function MobileBookingFloat() {
  const { t, lang } = useTranslation();
  const location = useLocation();
  const bookingPath = isLocalizedBasePath('/booking')
    ? getLocalizedPath('/booking', lang)
    : '/booking';
  const toursPath = isLocalizedBasePath('/tours')
    ? getLocalizedPath('/tours', lang)
    : '/tours';

  // Do not cover the booking form itself.
  if (getBasePath(location.pathname) === '/booking') return null;

  return (
    <>
      <div className="mobile-book-actions xl:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] flex w-[calc(100%-2rem)] max-w-sm gap-2">
        <Link
          to={toursPath}
          className="mobile-tours-entry min-w-0 flex-1 rounded-full bg-[#a04d1c] px-3 py-3.5 text-center text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#8a4118]"
        >
          {t('hero_mobile_tours')}
        </Link>
        <Link
          to={bookingPath}
          className="mobile-book-entry min-w-0 flex-1 rounded-full bg-gradient-to-r from-[#38b6ff] to-[#a34af0] px-3 py-3.5 text-center text-sm font-bold text-white shadow-lg"
        >
          {t('nav_book_now')}
        </Link>
      </div>
      <style>{`
        @keyframes mobile-float-in-right {
          from { opacity: 0; translate: 120% 0; }
          to { opacity: 1; translate: 0 0; }
        }
        @keyframes mobile-book-glow-pulse {
          0%, 100% { box-shadow: 0 0 12px rgba(56,182,255,.55), 0 0 24px rgba(163,74,240,.35); }
          50% { box-shadow: 0 0 22px rgba(56,182,255,.9), 0 0 42px rgba(163,74,240,.7); }
        }
        .mobile-book-entry {
          opacity: 0;
          animation:
            mobile-float-in-right .55s cubic-bezier(.22,1,.36,1) 1.4s both,
            mobile-book-glow-pulse 1.7s ease-in-out 1.95s infinite;
        }
        .mobile-tours-entry {
          opacity: 0;
          animation: mobile-float-in-right .55s cubic-bezier(.22,1,.36,1) 1.6s both;
        }
        @media (prefers-reduced-motion: reduce) {
          .mobile-book-entry, .mobile-tours-entry {
            opacity: 1;
            translate: 0 0;
            animation: none;
          }
        }
      `}</style>
    </>
  );
}