import { useEffect } from 'react';
import { Outlet } from 'react-router';
import { setLang, getLang } from '@/i18n';

export default function ArabicRoute() {
  useEffect(() => {
    if (getLang() !== 'ar') {
      setLang('ar');
    }
  }, []);

  return <Outlet />;
}
