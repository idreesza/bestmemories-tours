import { useState, useMemo, useEffect } from 'react';
import OptimizedImage from '@/components/OptimizedImage';
import { Link } from 'react-router';
import { useTranslation } from '@/hooks/useTranslation';
import { trpc } from '@/providers/trpc';
import { getWhatsAppLink } from '@/data/tours';
import { tours } from '@/data/tours';
import { getTourDetailByTourId } from '@/data/tour-details';
import { pageIntroductions } from '@/data/page-introductions';
import { Filter, MapPin, X, UtensilsCrossed } from 'lucide-react';
interface PublicCulinaryExperience {
  id: number;
  slug: string;
  name: string;
  description: string;
  image: string;
  city: string;
  dishName: string;
  dishCategory: string;
  originCountry: string;
  priceRange: string;
  relatedTourId: string | null;
}

export default function CulinaryExperiences() {
  const { t, lang } = useTranslation();
  const { data: experiences } = trpc.culinary.list.useQuery();

  const [city, setCity] = useState('all');
  const [dish, setDish] = useState('all');
  const [origin, setOrigin] = useState('all');
  const [selected, setSelected] = useState<PublicCulinaryExperience | null>(null);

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
    () => (experiences as PublicCulinaryExperience[] | undefined) ?? [],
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
          (origin === 'all' || e.originCountry === origin),
      ),
    [all, city, dish, origin],
  );

  const hasFilters = city !== 'all' || dish !== 'all' || origin !== 'all';
  const clearFilters = () => {
    setCity('all');
    setDish('all');
    setOrigin('all');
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
            backgroundImage: 'url(/images/culinary/mezze.webp)',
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

      <section className="bg-white border-b border-[#e8d5a3]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-[#4a4535] leading-7">{pageIntroductions[lang].culinary}</p>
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
                  <OptimizedImage
                    src={exp.image}
                    alt={`${exp.dishName} culinary experience in ${exp.city}`}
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

                  <div className="flex items-center justify-end pt-3 border-t border-[#e8d5a3]">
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
              <OptimizedImage src={selected.image} alt={`${selected.dishName} culinary experience in ${selected.city}`} width={960} height={720} className="w-full h-full object-cover" />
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
              <p className="text-[#a04d1c] font-semibold text-sm mb-4">Local specialty venue · {selected.priceRange}</p>

              <p className="text-[#4a4535] text-sm leading-relaxed mb-4">{selected.description}</p>

              <div className="flex items-start gap-2 text-sm text-[#7a7060] mb-4">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#2d5016]" />
                <span>Selected local venue in {selected.city}; exact venue details are shared after inquiry.</span>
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
                  `Hi! I would like to inquire about the ${selected.dishName} culinary experience in ${selected.city}. Can you help me arrange it?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 bg-[#25d366] text-[#0b3d2a] text-center font-semibold rounded-full hover:bg-[#1da851] transition-colors"
              >
                  Inquire about this experience
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
