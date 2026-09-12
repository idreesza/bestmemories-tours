import { describe, expect, it } from 'vitest';
import { getLocalizedTourTitle, tours } from './tours';

describe('getLocalizedTourTitle', () => {
  const tour = tours[0];

  it('uses catalog translations for supported tour-title languages', () => {
    expect(getLocalizedTourTitle(tour, 'ar')).toBe(tour.titleAr);
    expect(getLocalizedTourTitle(tour, 'fr')).toBe(tour.titleFr);
    expect(getLocalizedTourTitle(tour, 'es')).toBe(tour.titleEs);
  });

  it('falls back to English when a translated catalog title is unavailable', () => {
    expect(getLocalizedTourTitle(tour, 'en')).toBe(tour.title);
    expect(getLocalizedTourTitle(tour, 'zh')).toBe(tour.title);
    expect(getLocalizedTourTitle(tour, 'it')).toBe(tour.title);
    expect(getLocalizedTourTitle(tour, 'pt')).toBe(tour.title);
  });
});