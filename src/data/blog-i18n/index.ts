import type { Language } from '@/i18n';
import { getLocalizedPath } from '@/i18n';
import type { BlogPost, BlogSection, BlogFaq } from '../blog';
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

/** Whether a translated title and excerpt exist for this slug + language. */
export function hasLocalizedBlogCard(slug: string, lang: Language): boolean {
  const card = blogCardsByLang[lang]?.[slug];
  return Boolean(card?.title.trim() && card.excerpt.trim());
}

/** Localized full body content for a blog post, keyed by slug. */
export interface BlogBodyTranslation {
  seoTitle: string;
  metaDescription: string;
  sections: BlogSection[];
  faqs?: BlogFaq[];
}

export type BlogBodyTranslations = Record<string, BlogBodyTranslation>;

import { blogBodiesAr } from './bodies/ar';
import { blogBodiesFr } from './bodies/fr';
import { blogBodiesEs } from './bodies/es';
import { blogBodiesZh } from './bodies/zh';
import { blogBodiesIt } from './bodies/it';
import { blogBodiesPt } from './bodies/pt';
import { getLocalizedRelatedLinkLabel } from './related-links';

export { getLocalizedRelatedLinkLabel } from './related-links';

const blogBodiesByLang: Partial<Record<Language, BlogBodyTranslations>> = {
  ar: blogBodiesAr,
  fr: blogBodiesFr,
  es: blogBodiesEs,
  zh: blogBodiesZh,
  it: blogBodiesIt,
  pt: blogBodiesPt,
};

/** Whether a full body translation exists for this slug + language. */
export function hasLocalizedBlogBody(slug: string, lang: Language): boolean {
  return Boolean(blogBodiesByLang[lang]?.[slug]);
}

/** Returns all English posts, or only posts with a full translated body and card copy. */
export function getLocalizedBlogHubPosts(posts: BlogPost[], lang: Language): BlogPost[] {
  if (lang === 'en') return posts;
  return posts.filter(
    (post) => hasLocalizedBlogBody(post.slug, lang) && hasLocalizedBlogCard(post.slug, lang),
  );
}

/** Returns a real prerendered blog URL, falling back to the English canonical. */
export function getBlogPostPath(slug: string, lang: Language): string {
  if (lang !== 'en' && hasLocalizedBlogBody(slug, lang)) {
    return `${getLocalizedPath('/blog', lang)}/${slug}`;
  }
  return `/blog/${slug}`;
}

/**
 * Returns the post with title, excerpt, SEO fields, sections and FAQs
 * localized for `lang`, falling back to the English source content for any
 * missing piece. Dates, images, slugs and related-link paths are shared;
 * related-link labels are localized when a translation exists.
 */
export function getLocalizedBlogPost(post: BlogPost, lang: Language): BlogPost {
  if (lang === 'en') return post;
  const card = getLocalizedBlogCard(post, lang);
  const body = blogBodiesByLang[lang]?.[post.slug];
  return {
    ...post,
    title: card.title,
    excerpt: card.excerpt,
    seoTitle: body?.seoTitle ?? post.seoTitle,
    metaDescription: body?.metaDescription ?? post.metaDescription,
    sections: body?.sections ?? post.sections,
    faqs: body?.faqs ?? post.faqs,
    relatedLinks: post.relatedLinks?.map((link) => ({
      ...link,
      label: getLocalizedRelatedLinkLabel(link.label, lang),
    })),
  };
}
