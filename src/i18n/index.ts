export type Language = 'en' | 'ar' | 'fr' | 'es' | 'zh' | 'it' | 'pt';
import { en } from './en';

export type TranslationKey = keyof typeof en;
type Dictionary = Record<string, string>;

const dictionaries: Partial<Record<Language, Dictionary>> = { en };
const dictionaryLoaders: Record<Exclude<Language, 'en'>, () => Promise<Dictionary>> = {
  ar: () => import('./ar').then((module) => module.ar),
  fr: () => import('./fr').then((module) => module.fr),
  es: () => import('./es').then((module) => module.es),
  zh: () => import('./zh').then((module) => module.zh),
  it: () => import('./it').then((module) => module.it),
  pt: () => import('./pt').then((module) => module.pt),
};
const pendingLoads: Partial<Record<Language, Promise<Dictionary>>> = {};
let activeDictionary: Dictionary = en as Dictionary;

export const languageNames: Record<Language, string> = {
  en: 'EN',
  ar: 'AR',
  fr: 'FR',
  es: 'ES',
  zh: '中文',
  it: 'IT',
  pt: 'PT',
};

/**
 * URL prefix for each locale. English has no prefix (it lives at the root).
 * Every other locale is addressable at `/{prefix}` and `/{prefix}/<page>`.
 */
export const localePrefixes: Record<Language, string> = {
  en: '',
  ar: '/ar',
  fr: '/fr',
  es: '/es',
  zh: '/zh',
  it: '/it',
  pt: '/pt',
};

export const rtlLanguages: Language[] = ['ar'];

/**
 * The set of top-level pages that have real, crawlable localized URLs for
 * every supported language. Tour detail pages only exist in English today
 * because their long-form content has not been translated, so they are
 * intentionally excluded from this list. Blog and destination detail pages
 * are localized too, but as dynamic patterns — see `isLocalizedBasePath`.
 */
export const localizedBasePaths = [
  '',
  '/tours',
  '/destinations',
  '/guides',
  '/gallery',
  '/contact',
  '/custom-tour',
  '/booking',
  '/pay',
  '/pay/result',
  '/blog',
  '/faq',
  '/entry-fees',
  '/adventures',
] as const;

export type LocalizedBasePath = (typeof localizedBasePaths)[number];

const isBrowser = typeof window !== 'undefined';

let currentLang: Language = 'en';
const listeners = new Set<() => void>();

export function getLang(): Language {
  return currentLang;
}

export function setLang(lang: Language) {
  currentLang = lang;
  activeDictionary = dictionaries[lang] ?? (en as Dictionary);
  if (isBrowser) {
    document.documentElement.dir = rtlLanguages.includes(lang) ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    localStorage.setItem('preferred_lang', lang);
  }
  listeners.forEach(fn => fn());
  return loadDictionary(lang).then((dictionary) => {
    if (currentLang === lang) {
      activeDictionary = dictionary;
      listeners.forEach(fn => fn());
    }
  });
}

function loadDictionary(lang: Language): Promise<Dictionary> {
  const existing = dictionaries[lang];
  if (existing) return Promise.resolve(existing);
  const loader = dictionaryLoaders[lang as Exclude<Language, 'en'>];
  if (!pendingLoads[lang]) {
    pendingLoads[lang] = loader().then((dictionary) => {
      dictionaries[lang] = dictionary;
      return dictionary;
    });
  }
  return pendingLoads[lang]!;
}

export async function preloadAllTranslations(): Promise<void> {
  const languages = Object.keys(dictionaryLoaders) as Exclude<Language, 'en'>[];
  await Promise.all(languages.map((lang) => loadDictionary(lang)));
}

export function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function t(key: TranslationKey): string {
  return activeDictionary[key] || (en as Dictionary)[key] || key;
}

/**
 * Given a pathname, returns the locale its URL prefix maps to (defaulting to
 * English when there is no matching prefix). This is authoritative for SSR
 * and must never depend on localStorage.
 */
export function getLangFromPath(pathname: string): Language {
  const langs = Object.keys(localePrefixes) as Language[];
  for (const lang of langs) {
    const prefix = localePrefixes[lang];
    if (!prefix) continue;
    if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
      return lang;
    }
  }
  return 'en';
}

/** @deprecated use getLangFromPath(pathname) === 'ar' */
export function isArabicPath(pathname: string): boolean {
  return getLangFromPath(pathname) === 'ar';
}

/**
 * Strips a known locale prefix from a pathname, returning the canonical
 * (English) base path, e.g. `/fr/tours` -> `/tours`, `/ar` -> `/`.
 */
export function getBasePath(pathname: string): string {
  const lang = getLangFromPath(pathname);
  const prefix = localePrefixes[lang];
  if (!prefix) return pathname;
  const stripped = pathname.slice(prefix.length);
  return stripped === '' ? '/' : stripped;
}

/** Builds the URL for `basePath` (e.g. `/tours` or `/`) in the given locale. */
export function getLocalizedPath(basePath: string, lang: Language): string {
  const prefix = localePrefixes[lang];
  const normalized = basePath === '/' ? '' : basePath;
  if (!prefix && !normalized) return '/';
  return `${prefix}${normalized}` || '/';
}

/** Whether `basePath` (canonical English path) has a crawlable localized URL. */
export function isLocalizedBasePath(basePath: string): boolean {
  const normalized = basePath === '/' ? '' : basePath;
  // Blog + destination detail pages have fully translated bodies and real
  // /xx/blog/<slug> and /xx/destinations/<slug> URLs.
  if (normalized.startsWith('/blog/')) return true;
  if (normalized.startsWith('/destinations/')) return true;
  if (normalized.startsWith('/adventures/')) return true;
  return (localizedBasePaths as readonly string[]).includes(normalized);
}

/**
 * Syncs the active language to `pathname`. Call this on first load AND on
 * every client-side navigation (not just once at mount) so the language
 * state can never drift out of sync with the URL.
 *
 * - Locale-prefixed pages (`/fr`, `/ar/tours`, ...): the prefix is always
 *   authoritative.
 * - Unprefixed pages that DO have a localized URL in every language (see
 *   `localizedBasePaths`): English is authoritative too — landing on `/` or
 *   `/tours` always means English, regardless of a stale localStorage
 *   preference from a previous visit.
 * - Unprefixed pages that have no localized URL (tour detail pages, which
 *   only exist in English): language is a soft, client-only preference, so
 *   we honor the saved preference here.
 */
export async function syncLangForPath(pathname: string) {
  if (!isBrowser) return;
  const fromUrl = getLangFromPath(pathname);
  if (fromUrl !== 'en') {
    await setLang(fromUrl);
    return;
  }
  if (isLocalizedBasePath(getBasePath(pathname))) {
    await setLang('en');
    return;
  }
  const saved = localStorage.getItem('preferred_lang') as Language | null;
  if (saved && languageNames[saved] && getLang() !== saved) {
    await setLang(saved);
  } else if (!saved && getLang() !== 'en') {
    await setLang('en');
  }
}

export async function initLang() {
  if (!isBrowser) return;
  await syncLangForPath(window.location.pathname);
}
