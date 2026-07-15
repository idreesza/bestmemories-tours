import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router';
import { useTranslation } from '@/hooks/useTranslation';
import { trpc } from '@/providers/trpc';
import { getWhatsAppLink } from '@/data/tours';
import { tours } from '@/data/tours';
import { getTourDetailByTourId } from '@/data/tour-details';
import { Filter, Star, MapPin, X, UtensilsCrossed } from 'lucide-react';
import type { CulinaryExperience } from '@db/schema';
import { culinarySeedData } from '@db/culinary-seed';

function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            rating >= i - 0.25
              ? 'fill-[#c0622a] text-[#c0622a]'
              : rating >= i - 0.75
                ? 'fill-[#c0622a]/50 text-[#c0622a]'
                : 'text-[#e0d5c5]'
          }
        />
      ))}
    </span>
  );
}

/**
 * Static fallback mirroring the database seed. It lets build-time prerendering
 * emit real, indexable experience cards instead of a loading skeleton, and it
 * doubles as instant first-paint content until the live query resolves.
 */
const seedFallback: CulinaryExperience[] = culinarySeedData
  .map((d, i) => ({
    id: i + 1,
    slug: d.slug,
    name: d.name,
    description: d.description,
    image: d.image,
    city: d.city,
    dishName: d.dishName,
    dishCategory: d.dishCategory,
    originCountry: d.originCountry,
    restaurantName: d.restaurantName,
    restaurantRating: d.restaurantRating,
    reviewCount: d.reviewCount ?? 0,
    priceRange: d.priceRange,
    address: d.address,
    latitude: d.latitude ?? null,
    longitude: d.longitude ?? null,
    relatedTourId: d.relatedTourId ?? null,
    createdAt: new Date(0),
  }))
  .sort((a, b) => b.restaurantRating - a.restaurantRating);

export default function CulinaryExperiences() {
  const { t } = useTranslation();
  const { data: experiences } = trpc.culinary.list.useQuery();

  const [city, setCity] = useState('all');
  const [dish, setDish] = useState('all');
  const [origin, setOrigin] = useState('all');
  const [minRating, setMinRating] = useState(0);
  const [selected, setSelected] = useState<CulinaryExperience | null>(null);

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selected]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const all = useMemo(
    () => (experiences as CulinaryExperience[] | undefined) ?? seedFallback,
    [experiences],
  );

  const cities = useMemo(() => [...new Set(all.map((e) => e.city))].sort(), [all]);
  const dishes = useMemo(() => [...new Set(all.map((e) => e.dishName))].sort(), [all]);
  const origins = useMemo(() => [...new Set(all.map((e) => e.originCountry))].sort(), [all]);

  const filtered = useMemo(
    () =>
      all.filter(
        (e) =>
          (city === 'all' || e.city === city) &&
          (dish === 'all' || e.dishName === dish) &&
          (origin === 'all' || e.originCountry === origin) &&
          e.restaurantRating >= minRating,
      ),
    [all, city, dish, origin, minRating],
  );

  const hasFilters = city !== 'all' || dish !== 'all' || origin !== 'all' || minRating > 0;
  const clearFilters = () => {
    setCity('all');
    setDish('all');
    setOrigin('all');
    setMinRating(0);
  };

  const selectClass =
    'text-sm border border-[#e0d5c5] rounded-lg px-3 py-1.5 bg-[#faf7f0] focus:outline-none focus:border-[#2d5016] max-w-[160px]';

  const relatedTour = selected?.relatedTourId
    ? tours.find((tr) => tr.id === selected.relatedTourId)
    : undefined;
  const relatedTourDetail = selected?.relatedTourId
    ? getTourDetailByTourId(selected.relatedTourId)
    : undefined;

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 bg-[#2d5016] overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(/images/culinary/mezze.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('culinary_hero_title')}
          </h1>
          <p className="text-white/80 mt-4 max-w-2xl mx-auto">{t('culinary_hero_sub')}</p>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 lg:top-20 z-30 bg-white border-b border-[#e8d5a3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 text-[#7a7060] text-sm mr-1">
              <Filter size={16} />
              <span className="font-medium">Filter:</span>
            </div>

            <select value={city} onChange={(e) => setCity(e.target.value)} className={selectClass} aria-label={t('culinary_filter_city')}>
              <option value="all">{t('culinary_filter_city')}: {t('culinary_all')}</option>
              {cities.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <select value={dish} onChange={(e) => setDish(e.target.value)} className={selectClass} aria-label={t('culinary_filter_dish')}>
              <option value="all">{t('culinary_filter_dish')}: {t('culinary_all')}</option>
              {dishes.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>

            <select value={origin} onChange={(e) => setOrigin(e.target.value)} className={selectClass} aria-label={t('culinary_filter_origin')}>
              <option value="all">{t('culinary_filter_origin')}: {t('culinary_all')}</option>
              {origins.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>

            <div className="flex items-center gap-1.5">
              <span className="text-[#7a7060] text-sm">{t('culinary_filter_rating')}:</span>
              {[
                { v: 0, label: t('culinary_any') },
                { v: 4, label: '4+ ★' },
                { v: 4.5, label: '4.5+ ★' },
              ].map((r) => (
                <button
                  key={r.v}
                  onClick={() => setMinRating(r.v)}
                  className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors ${
                    minRating === r.v
                      ? 'bg-[#2d5016] text-white'
                      : 'bg-[#faf7f0] text-[#7a7060] hover:bg-[#e8d5a3]'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            {hasFilters && (
              <button
                onClick={clearFilters}
                className="ml-auto flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-[#c0622a] hover:bg-[#8a4118]/10 rounded-full transition-colors"
              >
                <X size={14} />
                {t('culinary_clear')}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-12 bg-[#faf7f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#7a7060] text-sm mb-6">
            {filtered.length} {t('culinary_results')}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((exp) => (
              <div
                key={exp.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2d5016]"
                onClick={() => setSelected(exp)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(exp);
                  }
                }}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={exp.image}
                    alt={exp.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 bg-[#2d5016] text-white text-xs font-semibold rounded-full">
                    {exp.city}
                  </span>
                  <span className="absolute top-3 right-3 px-3 py-1 bg-[#a04d1c] text-white text-xs font-semibold rounded-full">
                    {exp.dishCategory}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2 text-[#7a7060] text-xs mb-2">
                    <UtensilsCrossed size={14} />
                    <span>{exp.dishName} · {exp.originCountry}</span>
                  </div>

                  <h3 className="font-bold text-[#1a1a0f] text-lg mb-2 group-hover:text-[#c0622a] transition-colors">
                    {exp.name}
                  </h3>
                  <p className="text-[#7a7060] text-sm mb-4 line-clamp-2">{exp.description}</p>

                  <div className="flex items-center justify-between pt-3 border-t border-[#e8d5a3]">
                    <div className="flex items-center gap-2">
                      <Stars rating={exp.restaurantRating} />
                      <span className="text-sm font-bold text-[#1a1a0f]">{exp.restaurantRating.toFixed(1)}</span>
                      <span className="text-xs text-[#7a7060]">({exp.reviewCount.toLocaleString()})</span>
                    </div>
                    <span className="text-sm font-semibold text-[#2d5016]">{exp.priceRange}</span>
                  </div>

                  <button className="mt-4 w-full py-2.5 border border-[#2d5016] text-[#2d5016] text-sm font-semibold rounded-full hover:bg-[#2d5016] hover:text-white transition-colors">
                    {t('culinary_details')}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-[#7a7060] text-lg">{t('culinary_no_results')}</p>
              <button
                onClick={clearFilters}
                className="mt-4 px-6 py-2 bg-[#2d5016] text-white rounded-full hover:bg-[#3d6b1f] transition-colors"
              >
                {t('culinary_show_all')}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Detail modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/60 p-0 sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white w-full sm:max-w-2xl max-h-[92dvh] sm:rounded-2xl rounded-t-2xl overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={selected.name}
          >
            <div className="relative h-64 sm:h-72">
              <img src={selected.image} alt={selected.name} className="w-full h-full object-cover" />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>
              <span className="absolute bottom-3 left-3 px-3 py-1 bg-[#2d5016] text-white text-xs font-semibold rounded-full">
                {selected.city}
              </span>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-2.5 py-0.5 bg-[#a04d1c]/10 text-[#a04d1c] text-xs font-semibold rounded-full">
                  {selected.dishCategory}
                </span>
                <span className="px-2.5 py-0.5 bg-[#2d5016]/10 text-[#2d5016] text-xs font-semibold rounded-full">
                  {selected.dishName}
                </span>
                <span className="px-2.5 py-0.5 bg-[#faf7f0] text-[#7a7060] text-xs font-semibold rounded-full border border-[#e0d5c5]">
                  {t('culinary_filter_origin')}: {selected.originCountry}
                </span>
              </div>

              <h2
                className="text-2xl font-bold text-[#1a1a0f] mb-1"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {selected.name}
              </h2>
              <p className="text-[#a04d1c] font-semibold text-sm mb-4">{selected.restaurantName}</p>

              {/* Rating breakdown */}
              <div className="flex items-center gap-3 p-4 bg-[#faf7f0] rounded-xl mb-4">
                <span className="text-3xl font-bold text-[#1a1a0f]">
                  {selected.restaurantRating.toFixed(1)}
                </span>
                <div>
                  <Stars rating={selected.restaurantRating} size={18} />
                  <p className="text-xs text-[#7a7060] mt-0.5">
                    {selected.reviewCount.toLocaleString()} {t('culinary_reviews')} · {selected.priceRange}
                  </p>
                </div>
              </div>

              <p className="text-[#4a4535] text-sm leading-relaxed mb-4">{selected.description}</p>

              <div className="flex items-start gap-2 text-sm text-[#7a7060] mb-4">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#2d5016]" />
                {selected.latitude && selected.longitude ? (
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${selected.latitude},${selected.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#c0622a] underline underline-offset-2"
                  >
                    {selected.address}
                  </a>
                ) : (
                  <span>{selected.address}</span>
                )}
              </div>

              {relatedTour && (
                <div className="p-3 bg-[#2d5016]/5 border border-[#2d5016]/15 rounded-xl mb-5 text-sm">
                  <span className="text-[#7a7060]">{t('culinary_related_tour')} </span>
                  {relatedTourDetail ? (
                    <Link
                      to={`/tours/${relatedTourDetail.slug}`}
                      className="font-semibold text-[#2d5016] hover:text-[#c0622a] transition-colors"
                    >
                      {relatedTour.title}
                    </Link>
                  ) : (
                    <Link to="/tours" className="font-semibold text-[#2d5016] hover:text-[#c0622a] transition-colors">
                      {relatedTour.title}
                    </Link>
                  )}
                </div>
              )}

              <a
                href={getWhatsAppLink(
                  `Hi! I would like to book the culinary experience "${selected.name}" (${selected.restaurantName}, ${selected.city}). Can you help me arrange it?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 bg-[#25d366] text-[#0b3d2a] text-center font-semibold rounded-full hover:bg-[#1da851] transition-colors"
              >
                {t('culinary_book')}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
