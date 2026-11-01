import { Link } from 'react-router';
import { useTranslation } from '@/hooks/useTranslation';
import { getLocalizedPath } from '@/i18n';
import { MapPin, Phone, Mail, MessageCircle, Facebook, Instagram, Star } from 'lucide-react';
import { TRIPADVISOR_URL } from '@/data/business';
import { getTourDetailByTourId } from '@/data/tour-details';
import { getDestinationDetailById } from '@/data/destination-details';
import ContactHours from '@/components/ContactHours';

export default function Footer() {
  const { t, lang } = useTranslation();

  const tourLinks = [
    { label: 'Petra & Wadi Rum 2-Day', path: `/tours/${getTourDetailByTourId('petra-wadi-rum-2day')?.slug ?? ''}` },
    { label: 'Dead Sea & Baptism', path: `/tours/${getTourDetailByTourId('dead-sea-baptism')?.slug ?? ''}` },
    { label: 'Amman City & Jerash', path: `/tours/${getTourDetailByTourId('jerash-amman')?.slug ?? ''}` },
    { label: 'Best of Jordan 3-Day', path: `/tours/${getTourDetailByTourId('classical-jordan-3day')?.slug ?? ''}` },
    { label: t('view_all_tours'), path: '/tours' },
  ];

  const destLinks = [
    { label: 'Petra', path: `/destinations/${getDestinationDetailById('petra')?.slug ?? ''}` },
    { label: 'Wadi Rum', path: `/destinations/${getDestinationDetailById('wadi-rum')?.slug ?? ''}` },
    { label: 'Dead Sea', path: `/destinations/${getDestinationDetailById('dead-sea')?.slug ?? ''}` },
    { label: 'Jerash', path: `/destinations/${getDestinationDetailById('jerash')?.slug ?? ''}` },
    { label: 'Amman', path: `/destinations/${getDestinationDetailById('amman')?.slug ?? ''}` },
    { label: t('view_all_destinations'), path: '/destinations' },
  ];

  return (
    <footer className="bg-[#1a1a0f] text-[#e8d5a3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              <span className="text-[#c0622a]">Best</span> Memories
            </h3>
            <p className="text-[#c9b47a] text-sm leading-relaxed mb-6">
              {t('footer_tagline')}
            </p>
            <div className="flex gap-3">
              <a
                href="https://wa.me/962796544443"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="w-9 h-9 rounded-full bg-[#2d5016] flex items-center justify-center hover:bg-[#3d6b1f] transition-colors"
              >
                <MessageCircle size={16} className="text-white" />
              </a>
              <a
                href="mailto:info@bestmemories.tours"
                aria-label="Email us"
                className="w-9 h-9 rounded-full bg-[#2d5016] flex items-center justify-center hover:bg-[#3d6b1f] transition-colors"
              >
                <Mail size={16} className="text-white" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61593367088919"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="w-9 h-9 rounded-full bg-[#2d5016] flex items-center justify-center hover:bg-[#3d6b1f] transition-colors"
              >
                <Facebook size={16} className="text-white" />
              </a>
              <a
                href="https://www.instagram.com/bestmemoriesjo/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="w-9 h-9 rounded-full bg-[#2d5016] flex items-center justify-center hover:bg-[#3d6b1f] transition-colors"
              >
                <Instagram size={16} className="text-white" />
              </a>
            </div>
            <a
              href={TRIPADVISOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Read our reviews on Tripadvisor"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#2d5016] px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-[#3d6b1f]"
            >
              <Star size={15} aria-hidden="true" />
              Tripadvisor
            </a>
          </div>

          {/* Tours */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
              {t('footer_tours')}
            </h4>
            <ul className="space-y-2">
              {tourLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-[#c9b47a] text-sm hover:text-[#e8d5a3] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
              {t('footer_destinations')}
            </h4>
            <ul className="space-y-2">
              {destLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-[#c9b47a] text-sm hover:text-[#e8d5a3] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">
              {t('footer_contact')}
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://wa.me/962796544443"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#c9b47a] text-sm hover:text-[#25d366] transition-colors"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="tel:+962796544443"
                  className="flex items-center gap-2 text-[#c9b47a] text-sm hover:text-[#e8d5a3] transition-colors"
                >
                  <Phone size={16} />
                  +962 79 654 4443
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@bestmemories.tours"
                  className="flex items-center gap-2 text-[#c9b47a] text-sm hover:text-[#e8d5a3] transition-colors"
                >
                  <Mail size={16} />
                  info@bestmemories.tours
                </a>
              </li>
              <li>
                <a
                  href="https://maps.app.goo.gl/VDPpFqqrAf89xNEe8"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Find Best Memories in Amman on Google Maps"
                  className="flex items-start gap-2 text-[#c9b47a] text-sm hover:text-[#e8d5a3] transition-colors"
                >
                  <MapPin size={16} className="mt-0.5 shrink-0" />
                  Amman, Jordan
                </a>
              </li>
              <li className="text-[#c9b47a]">
                <ContactHours />
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-[#2d5016]/30 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[#a89f8d] text-xs">
            &copy; {new Date().getFullYear()} {t('footer_copyright')}
          </p>
          <nav className="flex flex-wrap justify-center gap-x-3 gap-y-2">
            <Link to="/privacy-policy" className="inline-flex min-h-6 items-center px-1 text-[#a89f8d] text-xs hover:text-[#e8d5a3] transition-colors">
              {t('footer_privacy')}
            </Link>
            <Link to="/terms" className="inline-flex min-h-6 items-center px-1 text-[#a89f8d] text-xs hover:text-[#e8d5a3] transition-colors">
              {t('footer_terms')}
            </Link>
            <Link to="/cancellation-policy" className="inline-flex min-h-6 items-center px-1 text-[#a89f8d] text-xs hover:text-[#e8d5a3] transition-colors">
              {t('footer_cancellation')}
            </Link>
            <Link to="/faq" className="inline-flex min-h-6 items-center px-1 text-[#a89f8d] text-xs hover:text-[#e8d5a3] transition-colors">
              {t('nav_faq')}
            </Link>
            <Link to="/entry-fees" className="inline-flex min-h-6 items-center px-1 text-[#a89f8d] text-xs hover:text-[#e8d5a3] transition-colors">
              {t('nav_entry_fees')}
            </Link>
            <Link to={getLocalizedPath('/pay', lang)} className="inline-flex min-h-6 items-center px-1 text-[#a89f8d] text-xs hover:text-[#e8d5a3] transition-colors">
              {t('nav_pay_deposit')}
            </Link>
          </nav>
          <p className="text-[#a89f8d] text-xs">{t('footer_licensed')}</p>
          <p className="text-[#a89f8d] text-xs">
            Website by{' '}
            <a
              href="https://koalas.social"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#e8d5a3] hover:text-white transition-colors underline underline-offset-2"
            >
              koalas.social
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
