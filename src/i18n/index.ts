import { en } from './en';
import { ar } from './ar';
import { fr } from './fr';
import { es } from './es';
import { zh } from './zh';
import { it } from './it';
import { pt } from './pt';

export type Language = 'en' | 'ar' | 'fr' | 'es' | 'zh' | 'it' | 'pt';

export const translations = { en, ar, fr, es, zh, it, pt };

export type Translations = typeof translations;
export type TranslationKey = keyof typeof en;

export const languageNames: Record<Language, string> = {
  en: 'EN',
  ar: 'AR',
  fr: 'FR',
  es: 'ES',
  zh: '中文',
  it: 'IT',
  pt: 'PT',
};

const isBrowser = typeof window !== 'undefined';

let currentLang: Language = 'en';
const listeners = new Set<() => void>();

export function getLang(): Language {
  return currentLang;
}

export function setLang(lang: Language) {
  currentLang = lang;
  if (isBrowser) {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    localStorage.setItem('preferred_lang', lang);
  }
  listeners.forEach(fn => fn());
}

export function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function t(key: TranslationKey): string {
  const tr = translations[currentLang] as Record<string, string>;
  return tr[key] || (translations.en as Record<string, string>)[key] || key;
}

export function isArabicPath(pathname: string): boolean {
  return pathname === '/ar' || pathname.startsWith('/ar/');
}

export function initLang() {
  if (!isBrowser) return;
  // URL prefix is authoritative: /ar* pages are always Arabic (matches SSR output)
  if (isArabicPath(window.location.pathname)) {
    setLang('ar');
    return;
  }
  const saved = localStorage.getItem('preferred_lang') as Language | null;
  if (saved && translations[saved]) {
    setLang(saved);
  } else {
    setLang('en');
  }
}
