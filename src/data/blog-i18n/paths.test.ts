import { describe, expect, it } from 'vitest';
import { getBlogPostPath, hasLocalizedBlogBody } from './index';
import type { Language } from '@/i18n';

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
});