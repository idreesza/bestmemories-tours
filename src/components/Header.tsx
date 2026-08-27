import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { useTranslation } from '@/hooks/useTranslation';
import { getBasePath, getLocalizedPath, isLocalizedBasePath, type Language } from '@/i18n';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const { t, lang, setLang } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const basePath = getBasePath(location.pathname);
  const canLocalizeCurrentPage = isLocalizedBasePath(basePath);
  const isHome = basePath === '/';

  const localizePath = (path: string) =>
    isLocalizedBasePath(path === '/' ? '/' : path) ? getLocalizedPath(path, lang) : path;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const langs: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'ar', label: 'AR' },
    { code: 'fr', label: 'FR' },
    { code: 'es', label: 'ES' },
    { code: 'zh', label: '中文' },
    { code: 'it', label: 'IT' },
    { code: 'pt', label: 'PT' },
  ];

  // When the current page has a real localized URL for every language, switching
  // language navigates there so search engines and users land on a crawlable
  // page. Otherwise (e.g. tour/destination/blog detail pages, which only exist
  // in English today) the switch only updates the UI chrome language in place.
  const langHref = (code: Language) => (canLocalizeCurrentPage ? getLocalizedPath(basePath, code) : undefined);

  const navItems = [
    { label: t('nav_home'), path: '/' },
    { label: t('nav_tours'), path: '/tours' },
    { label: t('nav_destinations'), path: '/destinations' },
    { label: t('nav_guides'), path: '/guides' },
    { label: t('nav_gallery'), path: '/gallery' },
    { label: t('nav_culinary'), path: '/culinary-experiences' },
    { label: t('nav_adventures'), path: '/adventures' },
    { label: t('nav_blog'), path: '/blog' },
    { label: t('nav_faq'), path: '/faq' },
    { label: t('nav_entry_fees'), path: '/entry-fees' },
    { label: t('nav_contact'), path: '/contact' },
  ];

  const bg = scrolled || !isHome ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent';
  const textColor = scrolled || !isHome ? 'text-[#1a1a0f]' : 'text-white';
  const borderColor = scrolled || !isHome ? 'border-[#e8d5a3]' : 'border-white/20';

  const LangButton = ({ code, label, className }: { code: Language; label: string; className: string }) => {
    const href = langHref(code);
    const activeClass = lang === code ? 'bg-[#a04d1c] text-white' : className;
    if (href) {
      return (
        <Link key={code} to={href} className={activeClass} onClick={() => setLang(code)}>
          {label}
        </Link>
      );
    }
    return (
      <button key={code} onClick={() => setLang(code)} className={activeClass}>
        {label}
      </button>
    );
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${bg} ${borderColor} border-b`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            to={localizePath('/')}
            className={`font-serif text-lg lg:text-xl font-bold tracking-wide ${textColor} transition-colors duration-300`}
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            <span className="text-[#c0622a]">Best</span> Memories
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={localizePath(item.path)}
                className={`px-3 py-2 text-sm font-medium ${textColor} hover:text-[#c0622a] transition-colors rounded-md`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side: Lang + Book */}
          <div className="hidden xl:flex items-center gap-2">
            {langs.map((l) => (
              <LangButton
                key={l.code}
                code={l.code}
                label={l.label}
                className={`px-2 py-1 text-xs font-semibold rounded-full transition-all ${textColor} hover:bg-[#e8d5a3]/30`}
              />
            ))}
            <Link
              to={localizePath('/booking')}
              className="ml-3 px-4 py-2 bg-gradient-to-r from-[#38b6ff] to-[#a34af0] text-white text-sm font-semibold rounded-full hover:opacity-90 transition-opacity"
            >
              {t('nav_book_now')}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className={`xl:hidden p-2 ${textColor}`}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-[#e8d5a3] shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={localizePath(item.path)}
                className="block px-3 py-2 text-[#1a1a0f] hover:bg-[#f5edd8] rounded-md font-medium"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex flex-wrap gap-2 pt-3 border-t border-[#e8d5a3] mt-3">
              {langs.map((l) => (
                <LangButton
                  key={l.code}
                  code={l.code}
                  label={l.label}
                  className="px-3 py-1 text-xs font-semibold rounded-full bg-[#f5edd8] text-[#1a1a0f]"
                />
              ))}
            </div>
            <Link
              to={localizePath('/booking')}
              onClick={() => setMobileOpen(false)}
              className="block mt-3 px-4 py-3 bg-gradient-to-r from-[#38b6ff] to-[#a34af0] text-white text-center font-semibold rounded-full"
            >
              {t('nav_book_now')}
            </Link>
          </div>
        </div>
      )}

      {/* Always-visible mobile booking CTA */}
      <Link
        to={localizePath('/booking')}
        onClick={() => setMobileOpen(false)}
        className="xl:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-sm py-3.5 bg-gradient-to-r from-[#38b6ff] to-[#a34af0] text-white text-center font-bold rounded-full mobile-book-glow"
      >
        {t('nav_book_now')}
      </Link>
      <style>{`
        @keyframes mobile-book-glow {
          0%, 100% { box-shadow: 0 0 12px rgba(56, 182, 255, .55), 0 0 24px rgba(163, 74, 240, .35); }
          50% { box-shadow: 0 0 22px rgba(56, 182, 255, .9), 0 0 42px rgba(163, 74, 240, .7); }
        }
        .mobile-book-glow { animation: mobile-book-glow 1.7s ease-in-out infinite; }
      `}</style>
    </header>
  );
}
