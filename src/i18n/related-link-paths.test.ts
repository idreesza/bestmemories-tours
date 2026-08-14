import { describe, it, expect } from 'vitest';
import { getLocalizedPath, isLocalizedBasePath } from './index';

/** Mirrors the link-target logic in BlogPost.tsx related service links. */
const relatedLinkTarget = (path: string, lang: Parameters<typeof getLocalizedPath>[1]) =>
  isLocalizedBasePath(path) ? getLocalizedPath(path, lang) : path;

describe('blog related-link localization', () => {
  it('locale-prefixes paths that have registered localized routes', () => {
    expect(relatedLinkTarget('/tours', 'fr')).toBe('/fr/tours');
    expect(relatedLinkTarget('/tours', 'ar')).toBe('/ar/tours');
    expect(relatedLinkTarget('/tours', 'en')).toBe('/tours');
  });

  it('leaves tour detail paths canonical (no /xx/tours/:slug routes exist)', () => {
    expect(relatedLinkTarget('/tours/petra-wadi-rum-2-day-tour', 'fr')).toBe(
      '/tours/petra-wadi-rum-2-day-tour',
    );
    expect(relatedLinkTarget('/tours/petra-wadi-rum-2-day-tour', 'zh')).toBe(
      '/tours/petra-wadi-rum-2-day-tour',
    );
  });

  it('keeps blog detail links localized', () => {
    expect(relatedLinkTarget('/blog/some-post', 'fr')).toBe('/fr/blog/some-post');
  });
});
