import { describe, expect, it } from 'vitest';
import { tours } from './tours';
import { tourDetails } from './tour-details';

const tourIds = new Set(tours.map((t) => t.id));
const detailByTourId = new Map(tourDetails.map((d) => [d.tourId, d]));

describe('tours ↔ tour-details pairing', () => {
  it('tour ids are unique in tours.ts', () => {
    const seen = new Set<string>();
    const dupes = tours.map((t) => t.id).filter((id) => (seen.has(id) ? true : (seen.add(id), false)));
    expect(dupes, `Duplicate tour ids in tours.ts: ${dupes.join(', ')}`).toEqual([]);
  });

  it('every tour in tours.ts has a TourDetail entry', () => {
    const missing = tours.filter((t) => !detailByTourId.has(t.id)).map((t) => t.id);
    expect(missing, `Tours missing a TourDetail (no detail page / sitemap entry): ${missing.join(', ')}`).toEqual([]);
  });

  it('every TourDetail references an existing tour', () => {
    const orphaned = tourDetails.filter((d) => !tourIds.has(d.tourId)).map((d) => d.tourId);
    expect(orphaned, `TourDetails whose tourId matches no tour: ${orphaned.join(', ')}`).toEqual([]);
  });

  it('tourIds are unique across TourDetails', () => {
    const seen = new Set<string>();
    const dupes = tourDetails.map((d) => d.tourId).filter((id) => (seen.has(id) ? true : (seen.add(id), false)));
    expect(dupes, `Duplicate tourIds in tour-details.ts: ${dupes.join(', ')}`).toEqual([]);
  });

  it('slugs are unique', () => {
    const seen = new Set<string>();
    const dupes = tourDetails.map((d) => d.slug).filter((s) => (seen.has(s) ? true : (seen.add(s), false)));
    expect(dupes, `Duplicate slugs in tour-details.ts: ${dupes.join(', ')}`).toEqual([]);
  });

  it('every relatedTours id resolves to a tour AND a TourDetail', () => {
    const problems: string[] = [];
    for (const detail of tourDetails) {
      for (const relatedId of detail.relatedTours) {
        if (!tourIds.has(relatedId)) {
          problems.push(`${detail.tourId} → "${relatedId}" is not a tour id`);
        } else if (!detailByTourId.has(relatedId)) {
          problems.push(`${detail.tourId} → "${relatedId}" has no TourDetail (would link to a missing page)`);
        }
      }
    }
    expect(problems, `Broken relatedTours references:\n${problems.join('\n')}`).toEqual([]);
  });

  it('no tour lists itself in relatedTours', () => {
    const selfRefs = tourDetails.filter((d) => d.relatedTours.includes(d.tourId)).map((d) => d.tourId);
    expect(selfRefs, `Tours referencing themselves in relatedTours: ${selfRefs.join(', ')}`).toEqual([]);
  });
});
