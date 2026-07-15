import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { useTranslation } from '@/hooks/useTranslation';
import { tours, tourCategories, getWhatsAppLink } from '@/data/tours';
import { getTourDetailByTourId } from '@/data/tour-details';
import { Clock, Filter } from 'lucide-react';

export default function Tours() {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let result = [...tours];

    if (activeFilter !== 'all') {
      result = result.filter((tour) => tour.category.includes(activeFilter));
    }

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'duration':
        result.sort((a, b) => a.durationHours - b.durationHours);
        break;
      default:
        result.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
    }

    return result;
  }, [activeFilter, sortBy]);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 bg-[#2d5016] overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(/images/hero/petra-hero.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('page_tours_title')}
          </h1>
          <p className="text-white/80 mt-4 max-w-2xl mx-auto">
            {t('page_tours_sub')}
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 lg:top-20 z-30 bg-white border-b border-[#e8d5a3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 text-[#7a7060] text-sm mr-2">
              <Filter size={16} />
              <span className="font-medium">Filter:</span>
            </div>
            {tourCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors ${
                  activeFilter === cat.id
                    ? 'bg-[#2d5016] text-white'
                    : 'bg-[#faf7f0] text-[#7a7060] hover:bg-[#e8d5a3]'
                }`}
              >
                {t(cat.labelKey)}
              </button>
            ))}

            <div className="ml-auto flex items-center gap-2">
              <span className="text-[#7a7060] text-sm">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm border border-[#e0d5c5] rounded-lg px-3 py-1.5 bg-[#faf7f0] focus:outline-none focus:border-[#2d5016]"
              >
                <option value="popular">{t('sort_popular')}</option>
                <option value="price-low">{t('sort_price_low')}</option>
                <option value="duration">{t('sort_duration')}</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Tour Grid */}
      <section className="py-12 bg-[#faf7f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#7a7060] text-sm mb-6">
            Showing {filtered.length} tour{filtered.length !== 1 ? 's' : ''}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((tour) => (
              <div
                key={tour.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 bg-[#2d5016] text-white text-xs font-semibold rounded-full">
                    {t('tour_private')}
                  </span>
                  {tour.popular && (
                    <span className="absolute top-3 right-3 px-3 py-1 bg-[#a04d1c] text-white text-xs font-semibold rounded-full">
                      Popular
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2 text-[#7a7060] text-xs mb-2">
                    <Clock size={14} />
                    <span>{tour.duration} · {tour.durationHours} hrs</span>
                  </div>

                  <h3 className="font-bold text-[#1a1a0f] text-lg mb-2 group-hover:text-[#c0622a] transition-colors">
                    {tour.title}
                  </h3>
                  <p className="text-[#7a7060] text-sm mb-4 line-clamp-2">
                    {tour.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {tour.highlights.slice(0, 3).map((h) => (
                      <span
                        key={h}
                        className="px-2 py-0.5 bg-[#2d5016]/10 text-[#2d5016] text-xs rounded-full"
                      >
                        {h}
                      </span>
                    ))}
                    {tour.highlights.length > 3 && (
                      <span className="px-2 py-0.5 text-[#7a7060] text-xs">
                        +{tour.highlights.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Expandable details */}
                  {expandedId === tour.id && (
                    <div className="mb-4 p-3 bg-[#faf7f0] rounded-lg">
                      <p className="text-xs font-semibold text-[#4a4535] mb-1">{t('tour_includes')}:</p>
                      <ul className="space-y-0.5">
                        {tour.includes.map((inc) => (
                          <li key={inc} className="text-xs text-[#7a7060] flex items-start gap-1.5">
                            <span className="text-[#25d366] mt-0.5">&#10003;</span>
                            {inc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-3 border-t border-[#e8d5a3]">
                    <div>
                      <span className="text-xs text-[#7a7060]">{t('tour_from')}</span>
                      <span className="text-2xl font-bold text-[#c0622a] ml-1">${tour.price}</span>
                      <span className="text-xs text-[#7a7060] ml-1">{t('tour_per_person')}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4">
                    {getTourDetailByTourId(tour.id) ? (
                      <Link
                        to={`/tours/${getTourDetailByTourId(tour.id)!.slug}`}
                        className="flex-1 py-2.5 border border-[#2d5016] text-[#2d5016] text-sm font-semibold rounded-full hover:bg-[#2d5016] hover:text-white transition-colors text-center"
                      >
                        {t('tour_details')}
                      </Link>
                    ) : (
                      <button
                        onClick={() => setExpandedId(expandedId === tour.id ? null : tour.id)}
                        className="flex-1 py-2.5 border border-[#2d5016] text-[#2d5016] text-sm font-semibold rounded-full hover:bg-[#2d5016] hover:text-white transition-colors"
                      >
                        {expandedId === tour.id ? 'Hide Details' : t('tour_details')}
                      </button>
                    )}
                    <a
                      href={getWhatsAppLink(tour.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 bg-[#25d366] text-[#0b3d2a] text-sm font-semibold rounded-full hover:bg-[#1da851] transition-colors text-center"
                    >
                      {t('tour_book_whatsapp')}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-[#7a7060] text-lg">No tours match your selected filter.</p>
              <button
                onClick={() => setActiveFilter('all')}
                className="mt-4 px-6 py-2 bg-[#2d5016] text-white rounded-full hover:bg-[#3d6b1f] transition-colors"
              >
                Show All Tours
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
