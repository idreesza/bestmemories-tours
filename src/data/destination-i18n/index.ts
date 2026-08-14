import type { Language } from '@/i18n';
import type { DestinationDetail } from '../destination-details';
import { destinationDetailsAr } from './ar';
import { destinationDetailsFr } from './fr';
import { destinationDetailsEs } from './es';
import { destinationDetailsZh } from './zh';
import { destinationDetailsIt } from './it';
import { destinationDetailsPt } from './pt';

/**
 * Localized long-form content for a destination detail page, keyed by the
 * canonical destination slug. Mirrors the blog-i18n bodies pattern.
 * Shared fields (slug, destinationId, images, related tours) stay canonical.
 */
export interface DestinationDetailTranslation {
  tagline: string;
  tags: string[];
  seoTitle: string;
  metaDescription: string;
  h1: string;
  longDescription: string[];
  facts: string[];
  howToVisit: string;
}

export type DestinationDetailTranslations = Record<string, DestinationDetailTranslation>;

const destinationDetailsByLang: Partial<Record<Language, DestinationDetailTranslations>> = {
  ar: destinationDetailsAr,
  fr: destinationDetailsFr,
  es: destinationDetailsEs,
  zh: destinationDetailsZh,
  it: destinationDetailsIt,
  pt: destinationDetailsPt,
};

/** Whether a full translation exists for this destination slug + language. */
export function hasLocalizedDestinationDetail(slug: string, lang: Language): boolean {
  return Boolean(destinationDetailsByLang[lang]?.[slug]);
}

/**
 * Returns the destination detail with all long-form fields localized for
 * `lang`, falling back to the English source content for any missing piece.
 */
export function getLocalizedDestinationDetail(
  detail: DestinationDetail,
  lang: Language,
): DestinationDetail {
  if (lang === 'en') return detail;
  const tr = destinationDetailsByLang[lang]?.[detail.slug];
  if (!tr) return detail;
  return {
    ...detail,
    seoTitle: tr.seoTitle,
    metaDescription: tr.metaDescription,
    h1: tr.h1,
    longDescription: tr.longDescription,
    facts: tr.facts,
    howToVisit: tr.howToVisit,
  };
}

/**
 * Returns the localized tagline and tags for a destination card/hero, keyed by
 * the canonical destination slug, falling back to the English values.
 */
export function getLocalizedDestinationCard(
  slug: string,
  lang: Language,
  fallback: { tagline: string; tags: string[] },
): { tagline: string; tags: string[] } {
  if (lang === 'en') return fallback;
  const tr = destinationDetailsByLang[lang]?.[slug];
  if (!tr) return fallback;
  return { tagline: tr.tagline, tags: tr.tags };
}
