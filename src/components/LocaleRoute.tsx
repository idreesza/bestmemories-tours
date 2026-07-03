import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { setLang, getLang, getLangFromPath } from '@/i18n';

/**
 * Wraps a group of locale-prefixed routes (e.g. /ar/*, /fr/*) and makes sure
 * the active language always matches the URL, not just localStorage.
 */
export default function LocaleRoute() {
  const location = useLocation();
  const lang = getLangFromPath(location.pathname);

  useEffect(() => {
    if (getLang() !== lang) {
      setLang(lang);
    }
  }, [lang]);

  return <Outlet />;
}
