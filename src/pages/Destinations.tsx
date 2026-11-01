import { Link } from 'react-router';
import OptimizedImage from '@/components/OptimizedImage';
import { useTranslation } from '@/hooks/useTranslation';
import { destinations } from '@/data/destinations';
import { getDestinationDetailById } from '@/data/destination-details';
import { getLocalizedDestinationCard } from '@/data/destination-i18n';
import { getLocalizedPath } from '@/i18n';

export default function Destinations() {
  const { t, lang } = useTranslation();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 bg-[#2d5016] overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(/images/wadi-rum-branded/wadi-rum-desert-panorama.webp)',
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
            {destinations.map((dest) => {
              const detail = getDestinationDetailById(dest.id);
              const localized = getLocalizedDestinationCard(detail?.slug ?? dest.id, lang, {
                name: dest.name,
                tagline: dest.tagline,
                tags: dest.tags,
              });
              const card = (
                <>
                  <OptimizedImage
                    src={dest.image}
                    alt={localized.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a0f]/80 via-[#1a1a0f]/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex gap-2 mb-2 flex-wrap">
                      {localized.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-[#a04d1c] text-white text-xs font-medium rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3
                      className="text-xl font-bold text-white"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {localized.name}
                    </h3>
                    <p className="text-white/80 text-sm mt-1 line-clamp-1">{localized.tagline}</p>
                    <span className="inline-block mt-2 text-white/90 text-xs font-semibold underline underline-offset-2">
                      {t('destination_explore')} {localized.name} &rarr;
                    </span>
                  </div>
                </>
              );
              return detail ? (
                <Link
                  key={dest.id}
                  to={getLocalizedPath(`/destinations/${detail.slug}`, lang)}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden text-left block"
                >
                  {card}
                </Link>
              ) : (
                <div key={dest.id} className="group relative aspect-[4/3] rounded-2xl overflow-hidden">
                  {card}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
