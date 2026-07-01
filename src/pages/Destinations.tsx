import { useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from '@/hooks/useTranslation';
import { destinations } from '@/data/destinations';
import { tours, getWhatsAppLink } from '@/data/tours';
import { MapPin, ArrowRight, X } from 'lucide-react';

export default function Destinations() {
  const { t } = useTranslation();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = destinations.find((d) => d.id === selectedId);

  const relatedTours = selected
    ? tours.filter((t) => selected.relatedTours.includes(t.id))
    : [];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 bg-[#2d5016] overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(/images/hero/wadi-rum-hero.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('page_destinations_title')}
          </h1>
          <p className="text-white/80 mt-4 max-w-2xl mx-auto">
            {t('page_destinations_sub')}
          </p>
        </div>
      </section>

      {/* Destination Grid */}
      <section className="py-16 bg-[#faf7f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest) => (
              <button
                key={dest.id}
                onClick={() => setSelectedId(dest.id)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden text-left"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a0f]/80 via-[#1a1a0f]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex gap-2 mb-2 flex-wrap">
                    {dest.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-[#c0622a] text-white text-xs font-medium rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3
                    className="text-xl font-bold text-white"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {dest.name}
                  </h3>
                  <p className="text-white/80 text-sm mt-1 line-clamp-1">{dest.tagline}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 backdrop-blur-sm p-4 pt-20"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full my-8 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-80">
              <img
                src={selected.image}
                alt={selected.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <button
                onClick={() => setSelectedId(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
              >
                <X size={20} />
              </button>
              <div className="absolute bottom-4 left-4">
                <h2
                  className="text-3xl font-bold text-white"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {selected.name}
                </h2>
                <div className="flex gap-2 mt-2">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-[#4a4535] leading-relaxed">{selected.description}</p>

              {relatedTours.length > 0 && (
                <div className="mt-8">
                  <h3 className="font-bold text-[#1a1a0f] mb-4">Related Tours</h3>
                  <div className="space-y-3">
                    {relatedTours.map((tour) => (
                      <div
                        key={tour.id}
                        className="flex items-center justify-between p-4 bg-[#faf7f0] rounded-xl"
                      >
                        <div>
                          <p className="font-semibold text-[#1a1a0f]">{tour.title}</p>
                          <p className="text-sm text-[#7a7060]">{tour.duration} · From ${tour.price}</p>
                        </div>
                        <a
                          href={getWhatsAppLink(tour.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 bg-[#25d366] text-white text-sm font-semibold rounded-full hover:bg-[#1da851] transition-colors shrink-0"
                        >
                          Book
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 flex gap-3">
                <Link
                  to="/tours"
                  className="flex-1 text-center py-3 border-2 border-[#2d5016] text-[#2d5016] font-semibold rounded-full hover:bg-[#2d5016] hover:text-white transition-colors"
                >
                  View All Tours
                </Link>
                <a
                  href={getWhatsAppLink(`Hi! I am interested in visiting ${selected.name}. Can you help me plan?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-3 bg-[#c0622a] text-white font-semibold rounded-full hover:bg-[#9e4e20] transition-colors"
                >
                  Inquire Now
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
