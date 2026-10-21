import { describe, expect, it } from 'vitest';
import {
  getBlogPostPath,
  getLocalizedBlogHubPosts,
  hasLocalizedBlogBody,
  hasLocalizedBlogCard,
} from './index';
import type { Language } from '@/i18n';
import { blogPosts } from '../blog';

describe('localized blog paths', () => {
  it('uses the locale URL only when a full translated body exists', () => {
    expect(hasLocalizedBlogBody('jordan-map-itinerary-planner', 'es')).toBe(true);
    expect(getBlogPostPath('jordan-map-itinerary-planner', 'es'))
      .toBe('/es/blog/jordan-map-itinerary-planner');
  });

  it('falls back to the English canonical for untranslated articles', () => {
    expect(hasLocalizedBlogBody('jordan-map-itinerary-planner', 'fr')).toBe(false);
    expect(getBlogPostPath('jordan-map-itinerary-planner', 'fr'))
      .toBe('/blog/jordan-map-itinerary-planner');
  });

  it('never prefixes an English blog URL', () => {
    const languages: Language[] = ['en'];
    for (const lang of languages) {
      expect(getBlogPostPath('jordan-travel-guide', lang)).toBe('/blog/jordan-travel-guide');
    }
  });

  it('keeps every English article on the English hub', () => {
    expect(getLocalizedBlogHubPosts(blogPosts, 'en')).toEqual(blogPosts);
  });

  it('shows only fully translated articles with localized card copy on other hubs', () => {
    const languages: Language[] = ['ar', 'fr', 'es', 'zh', 'it', 'pt'];

    for (const lang of languages) {
      const posts = getLocalizedBlogHubPosts(blogPosts, lang);

      expect(posts.length).toBeGreaterThan(0);
      expect(posts.length).toBeLessThan(blogPosts.length);
      for (const post of posts) {
        expect(hasLocalizedBlogBody(post.slug, lang)).toBe(true);
        expect(hasLocalizedBlogCard(post.slug, lang)).toBe(true);
      }
    }
  });
});
