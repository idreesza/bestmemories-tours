import { useTranslation } from '@/hooks/useTranslation';
import { Link, useLocation } from 'react-router';
import { CreditCard } from 'lucide-react';
import { getLocalizedPath } from '@/i18n';

export default function WhatsAppFloat() {
  const { t, lang } = useTranslation();
  const { pathname } = useLocation();
  const isPaymentPage = /(?:^|\/)(?:pay(?:\/result)?|admin\/payments)\/?$/.test(pathname);

  if (isPaymentPage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 floating-booking-widgets">
      <a
        href="https://t.me/BestMemoriesTour"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-telegram-entry flex items-center gap-2 bg-[#229ED9] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
        aria-label="Book on Telegram"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.94 2.66a1.5 1.5 0 0 0-1.54-.18L2.55 9.36a1.4 1.4 0 0 0 .08 2.64l4.55 1.5 1.76 5.32a1.4 1.4 0 0 0 2.36.53l2.55-2.55 4.45 3.28a1.5 1.5 0 0 0 2.35-.9l1.8-15.08a1.5 1.5 0 0 0-.51-1.44ZM9.4 13.02l8.65-6.27-7.17 7.42-.63 2.35-.85-3.5Z" />
        </svg>
        <span className="font-semibold text-sm hidden sm:inline">Book on Telegram</span>
      </a>
      <a
        href="https://wa.me/962796544443?text=Hi! I am interested in booking a tour in Jordan"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp-entry flex items-center gap-2 bg-[#25d366] text-[#0b3d2a] px-4 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span className="font-semibold text-sm hidden sm:inline">{t('whatsapp_float')}</span>
      </a>
      <Link
        to={getLocalizedPath('/pay', lang)}
        className="floating-pay-entry flex items-center gap-2 rounded-full bg-[#2d5016] px-3 py-2.5 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#3d6b1f] hover:shadow-xl sm:px-4 sm:py-3"
        aria-label={t('nav_pay_deposit')}
      >
        <CreditCard size={21} aria-hidden="true" />
        <span className="text-xs font-semibold sm:text-sm">{t('nav_pay_deposit')}</span>
      </Link>
      <style>{`
        @keyframes pulse-green {
          0%, 100% { box-shadow: 0 4px 20px rgba(37,211,102,0.4); }
          50% { box-shadow: 0 4px 35px rgba(37,211,102,0.7); }
        }
        .floating-whatsapp-entry {
          animation: pulse-green 2s infinite;
        }
        @media (max-width: 1279px) {
          .floating-telegram-entry, .floating-whatsapp-entry, .floating-pay-entry {
            opacity: 0;
            translate: 120% 0;
            animation: none;
            transition: opacity .35s ease, translate .5s cubic-bezier(.22,1,.36,1);
          }
          body.has-scrolled .floating-telegram-entry,
          body.has-scrolled .floating-whatsapp-entry,
          body.has-scrolled .floating-pay-entry {
            opacity: 1;
            translate: 0 0;
          }
          body.has-scrolled .floating-whatsapp-entry {
            transition-delay: .2s;
            animation: pulse-green 2s ease-in-out .8s infinite;
          }
          body.has-scrolled .floating-pay-entry {
            transition-delay: .4s;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .floating-telegram-entry, .floating-whatsapp-entry, .floating-pay-entry { transition: none; }
          .floating-whatsapp-entry, body.has-scrolled .floating-whatsapp-entry { animation: none; }
        }
        [dir="rtl"] .floating-booking-widgets { right: auto; left: 1.5rem; align-items: flex-start; }
        @media (max-width: 1279px) {
          .floating-booking-widgets { bottom: 5.5rem; }
        }
      `}</style>
    </div>
  );
}
