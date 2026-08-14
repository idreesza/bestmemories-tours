import type { Language } from '@/i18n';
import type { BlogPost } from '../blog';
import { blogCardsAr } from './ar';
import { blogCardsFr } from './fr';
import { blogCardsEs } from './es';
import { blogCardsZh } from './zh';
import { blogCardsIt } from './it';
import { blogCardsPt } from './pt';

/** Localized card content (title + excerpt) for a blog post, keyed by slug. */
export interface BlogCardTranslation {
  title: string;
  excerpt: string;
}

export type BlogCardTranslations = Record<string, BlogCardTranslation>;

const blogCardsByLang: Partial<Record<Language, BlogCardTranslations>> = {
  ar: blogCardsAr,
  fr: blogCardsFr,
  es: blogCardsEs,
  zh: blogCardsZh,
  it: blogCardsIt,
  pt: blogCardsPt,
};

/**
 * Returns the localized title + excerpt for a post in the given language,
 * falling back to the English source content when no translation exists.
 */
export function getLocalizedBlogCard(
  post: BlogPost,
  lang: Language,
): BlogCardTranslation {
  const translated = blogCardsByLang[lang]?.[post.slug];
  return {
    title: translated?.title ?? post.title,
    excerpt: translated?.excerpt ?? post.excerpt,
  };
}
