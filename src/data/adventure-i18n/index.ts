import type { Language } from '@/i18n';
import type { Adventure } from '../adventures';
import { adventureTranslationsAr } from './ar';
import { adventureTranslationsFr } from './fr';
import { adventureTranslationsEs } from './es';
import { adventureTranslationsZh } from './zh';
import { adventureTranslationsIt } from './it';
import { adventureTranslationsPt } from './pt';

/**
 * Translated fields for a single adventure, keyed by the canonical slug.
 * Non-translated fields (slug, id, category, emoji, location, experienceLevel,
 * duration, bestTime, bestTimeMonths, bestTimeTemps, weatherSeverity, image,
 * popular) remain from the canonical English source.
 */
export interface AdventureTranslation {
  title: string;
  shortDescription: string;
  description: string[];
  includes: string[];
  weatherWarning: string;
  extras?: { heading: string; items: string[] }[];
}

export type AdventureTranslations = Record<string, AdventureTranslation>;

const translationsByLang: Partial<Record<Language, AdventureTranslations>> = {
  ar: adventureTranslationsAr,
  fr: adventureTranslationsFr,
  es: adventureTranslationsEs,
  zh: adventureTranslationsZh,
  it: adventureTranslationsIt,
  pt: adventureTranslationsPt,
};

/** Whether a translation exists for this adventure slug + language. */
export function hasLocalizedAdventure(slug: string, lang: Language): boolean {
  return Boolean(translationsByLang[lang]?.[slug]);
}

/**
 * Returns the adventure with translatable fields localized for `lang`,
 * falling back to the English source content for any missing piece.
 * Non-translatable fields (slug, category, emoji, location, experienceLevel,
 * duration, bestTime*, weatherSeverity, image, popular) are always canonical.
 */
export function getLocalizedAdventure(adventure: Adventure, lang: Language): Adventure {
  if (lang === 'en') return adventure;
  const tr = translationsByLang[lang]?.[adventure.slug];
  if (!tr) return adventure;
  return {
    ...adventure,
    title: tr.title,
    shortDescription: tr.shortDescription,
    description: tr.description,
    includes: tr.includes,
    weatherWarning: tr.weatherWarning,
    ...(tr.extras !== undefined ? { extras: tr.extras } : {}),
  };
}
