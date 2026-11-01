import { useState, useMemo } from 'react';
import OptimizedImage from '@/components/OptimizedImage';
import { useTranslation } from '@/hooks/useTranslation';
import { galleryImages } from '@/data/gallery';
import { pageIntroductions } from '@/data/page-introductions';
import { X, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

const categories = [
  { id: 'all', labelKey: 'gallery_all' as const },
  { id: 'petra', labelKey: 'gallery_petra' as const },
  { id: 'wadi-rum', labelKey: 'gallery_wadi_rum' as const },
  { id: 'dead-sea', labelKey: 'gallery_dead_sea' as const },
  { id: 'amman', labelKey: 'gallery_amman' as const },
  { id: 'other', labelKey: 'gallery_other' as const },
];

export default function Gallery() {
  const { t, lang } = useTranslation();
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return galleryImages;
    return galleryImages.filter((img) => img.category === activeCategory);
  }, [activeCategory]);

  const openLightbox = (index: number) => {
    const actualIndex = galleryImages.findIndex((img) => img.id === filtered[index].id);
    setLightboxIndex(actualIndex);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % galleryImages.length);
    }
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative py-20 bg-[#2d5016] overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(/images/dead-sea-branded/dead-sea-salt-crystal-shore-jordan.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('page_gallery_title')}
          </h1>
          <p className="text-white/80 mt-4 max-w-2xl mx-auto">
            {t('page_gallery_sub')}
          </p>
        </div>
      </section>

      <section className="bg-white border-b border-[#e8d5a3]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-[#4a4535] leading-7">{pageIntroductions[lang].gallery}</p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-16 lg:top-20 z-30 bg-white border-b border-[#e8d5a3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-[#2d5016] text-white'
                    : 'bg-[#faf7f0] text-[#7a7060] hover:bg-[#e8d5a3]'
                }`}
              >
                {t(cat.labelKey)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 bg-[#faf7f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
            {filtered.map((img, i) => (
              <button
                key={img.id}
                onClick={() => openLightbox(i)}
                className="group relative block w-full break-inside-avoid rounded-xl overflow-hidden"
              >
                <OptimizedImage
                  src={img.src}
                  alt={img.alt}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#1a1a0f]/0 group-hover:bg-[#1a1a0f]/40 transition-colors flex items-end">
                  <div className="p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="flex items-center gap-1 text-white text-sm font-medium">
                      <MapPin size={14} />
                      {img.location}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
          >
            <X size={24} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
          >
            <ChevronRight size={24} />
          </button>

          <div
            className="max-w-5xl max-h-[85vh] mx-16"
            onClick={(e) => e.stopPropagation()}
          >
            <OptimizedImage
              src={galleryImages[lightboxIndex].src}
              alt={galleryImages[lightboxIndex].alt}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            <p className="text-center text-white mt-3 text-lg font-medium">
              {galleryImages[lightboxIndex].alt}
            </p>
            <p className="text-center text-white/60 text-sm">
              {galleryImages[lightboxIndex].location}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
