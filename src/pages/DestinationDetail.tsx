import { useEffect, useState } from 'react';
import OptimizedImage from '@/components/OptimizedImage';
import { Link, useParams } from 'react-router';
import { destinations } from '@/data/destinations';
import { getDestinationDetailBySlug } from '@/data/destination-details';
import { getLocalizedDestinationDetail, getLocalizedDestinationCard } from '@/data/destination-i18n';
import { destinationPhotos } from '@/data/destination-photos';
import { tours, getWhatsAppLink } from '@/data/tours';
import { getTourDetailByTourId } from '@/data/tour-details';
import NotFound from '@/pages/NotFound';
import { useTranslation } from '@/hooks/useTranslation';
import { getLocalizedPath } from '@/i18n';
import { X, ChevronLeft, ChevronRight, ArrowLeft, MapPin, Check } from 'lucide-react';

export default function DestinationDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useTranslation();
  const sourceDetail = slug ? getDestinationDetailBySlug(slug) : undefined;
  const detail = sourceDetail ? getLocalizedDestinationDetail(sourceDetail, lang) : undefined;
  const destination = detail ? destinations.find((d) => d.id === detail.destinationId) : undefined;
  const photos = destination ? (destinationPhotos[destination.id] ?? []) : [];
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setLightboxIndex(null);
  }, [slug]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      else if (e.key === 'ArrowLeft')
        setLightboxIndex((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
      else if (e.key === 'ArrowRight')
        setLightboxIndex((i) => (i === null ? i : (i + 1) % photos.length));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex !== null, photos.length]);

  if (!detail || !destination) return <NotFound />;

  const relatedTours = tours.filter((t) => destination.relatedTours.includes(t.id));
  const card = getLocalizedDestinationCard(detail.slug, lang, {
    name: destination.name,
    tagline: destination.tagline,
    tags: destination.tags,
  });

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[45vh] min-h-[320px] overflow-hidden">
        <OptimizedImage src={destination.image} alt={detail.h1} width={1600} height={900} sizes="100vw" loading="eager" fetchPriority="high" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/20" />
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-8">
          <nav aria-label="Breadcrumb" className="text-white/80 text-sm mb-3">
            <ol className="flex items-center gap-1.5 flex-wrap">
              <li><Link to={getLocalizedPath('/', lang)} className="hover:text-white">{t('nav_home')}</Link></li>
              <li aria-hidden="true"><ChevronRight size={14} /></li>
              <li><Link to={getLocalizedPath('/destinations', lang)} className="hover:text-white">{t('nav_destinations')}</Link></li>
              <li aria-hidden="true"><ChevronRight size={14} /></li>
              <li className="text-white font-medium" aria-current="page">{card.name}</li>
            </ol>
          </nav>
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {detail.h1}
          </h1>
          <p className="text-white/85 mt-3 max-w-2xl">{card.tagline}</p>
          <div className="flex gap-2 mt-4 flex-wrap">
            {card.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-white/15 backdrop-blur-sm text-white text-xs rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#faf7f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <Link to={getLocalizedPath('/destinations', lang)} className="inline-flex items-center gap-1.5 text-[#2d5016] text-sm font-semibold hover:underline mb-6">
              <ArrowLeft size={16} /> {t('dest_all_destinations')}
            </Link>

            {detail.longDescription.map((p, i) =>
              p.startsWith('## ') ? (
                <h2
                  key={i}
                  className="text-2xl font-bold text-[#1a1a0f] mt-8 mb-3"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {p.slice(3)}
                </h2>
              ) : (
                <p key={i} className="text-[#4a4535] leading-relaxed mb-4">{p}</p>
              ),
            )}

            {/* Photo gallery */}
            {photos.length > 0 && (
              <div className="mt-10">
                <h2 className="text-2xl font-bold text-[#1a1a0f] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {t('dest_photo_gallery')}
                </h2>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {photos.map((photo, i) => (
                    <button
                      key={photo.src}
                      onClick={() => setLightboxIndex(i)}
                      className="relative aspect-square rounded-lg overflow-hidden group"
                      aria-label={`Open photo: ${photo.alt}`}
                    >
                      <OptimizedImage
                        src={photo.thumb}
                        alt={photo.alt}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* How to visit */}
            <div className="mt-10 bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-2xl font-bold text-[#1a1a0f] mb-3 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                <MapPin size={22} className="text-[#c0622a]" /> {t('dest_how_to_visit')}
              </h2>
              <p className="text-[#4a4535] leading-relaxed">{detail.howToVisit}</p>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
              <h2 className="font-bold text-[#1a1a0f] mb-4">{t('dest_quick_facts')}</h2>
              <ul className="space-y-2.5">
                {detail.facts.map((fact) => (
                  <li key={fact} className="flex items-start gap-2 text-sm text-[#4a4535]">
                    <Check size={16} className="text-[#2d5016] mt-0.5 shrink-0" /> {fact}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={getWhatsAppLink(`Hi! I am interested in visiting ${destination.name}. Can you help me plan?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-3 bg-[#25d366] text-[#0b3d2a] font-semibold rounded-full hover:bg-[#1da851] transition-colors text-center"
            >
              {t('dest_plan_whatsapp')}
            </a>
          </aside>
        </div>
      </section>

      {/* Tours that visit */}
      {relatedTours.length > 0 && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#1a1a0f] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              {t('dest_tours_that_visit').replace('{name}', card.name)}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedTours.map((tour) => {
                const td = getTourDetailByTourId(tour.id);
                const card = (
                  <>
                    <div className="h-44 overflow-hidden">
                      <OptimizedImage
                        src={tour.image}
                        alt={tour.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-[#1a1a0f] group-hover:text-[#c0622a] transition-colors">{tour.title}</h3>
                      <p className="text-sm text-[#7a7060] mt-1">
                        {tour.duration} · From ${tour.price}
                      </p>
                    </div>
                  </>
                );
                return td ? (
                  <Link
                    key={tour.id}
                    to={`/tours/${td.slug}`}
                    className="group bg-[#faf7f0] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
                  >
                    {card}
                  </Link>
                ) : (
                  <Link
                    key={tour.id}
                    to="/tours"
                    className="group bg-[#faf7f0] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
                  >
                    {card}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox */}
      {lightboxIndex !== null && photos[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={photos[lightboxIndex].alt}
        >
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors text-white"
            aria-label="Close photo"
          >
            <X size={22} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length);
            }}
            className="absolute left-2 sm:left-6 w-11 h-11 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors text-white"
            aria-label="Previous photo"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <OptimizedImage
              src={photos[lightboxIndex].src}
              alt={photos[lightboxIndex].alt}
              className="max-h-[75vh] max-w-full object-contain rounded-lg"
            />
            <p className="text-white/80 text-sm mt-3 text-center">
              {photos[lightboxIndex].alt} · {lightboxIndex + 1}/{photos.length}
            </p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % photos.length);
            }}
            className="absolute right-2 sm:right-6 w-11 h-11 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors text-white"
            aria-label="Next photo"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </div>
  );
}
