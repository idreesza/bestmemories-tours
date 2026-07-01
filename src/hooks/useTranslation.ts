import { useState, useEffect, useCallback } from 'react';
import { t, getLang, setLang, subscribe, type Language, type TranslationKey } from '@/i18n';

export function useTranslation() {
  const [, setTick] = useState(0);

  useEffect(() => {
    return subscribe(() => setTick(v => v + 1));
  }, []);

  const translate = useCallback((key: TranslationKey) => t(key), []);

  return {
    t: translate,
    lang: getLang(),
    setLang: (lang: Language) => setLang(lang),
    isRTL: getLang() === 'ar',
  };
}
