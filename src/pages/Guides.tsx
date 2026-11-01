import { useTranslation } from '@/hooks/useTranslation';
import OptimizedImage from '@/components/OptimizedImage';
import { guides } from '@/data/guides';
import { getWhatsAppLink } from '@/data/tours';
import { Star, MessageCircle, Globe, Award } from 'lucide-react';

export default function Guides() {
  const { t } = useTranslation();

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
            {t('page_guides_title')}
          </h1>
          <p className="text-white/80 mt-4 max-w-2xl mx-auto">
            {t('page_guides_sub')}
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-2xl sm:text-3xl font-bold text-[#1a1a0f] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Your Jordan Family
          </h2>
          <p className="text-[#7a7060] leading-relaxed">
            We are not a faceless travel agency — we are a team of passionate Jordanians who love sharing
            our country with visitors. When you tour with us, you are not just a client, you are our guest.
            We take pride in showing you the Jordan we know and love, from ancient ruins to hidden local
            gems, from bustling city markets to quiet desert sunsets. Every tour is personal because Jordan is personal to us.
          </p>
        </div>
      </section>

      {/* Guide Profiles */}
      <section className="py-16 bg-[#faf7f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {guides.map((guide) => (
              <div
                key={guide.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="sm:flex">
                  <div className="sm:w-48 h-64 sm:h-auto shrink-0">
                    <OptimizedImage
                      src={guide.image}
                      alt={guide.name}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-[#1a1a0f] text-lg">{guide.name}</h3>
                        <p className="text-[#a04d1c] text-sm font-medium">{guide.title}</p>
                      </div>
                      {guide.available && (
                        <span className="px-2.5 py-1 bg-[#25d366]/10 text-[#25d366] text-xs font-semibold rounded-full">
                          Available
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 text-[#7a7060] text-xs mb-3">
                      <Award size={14} />
                      <span>{guide.experience} {t('guide_experience')}</span>
                    </div>

                    <div className="flex items-center gap-1.5 mb-3">
                      <Globe size={14} className="text-[#2d5016]" />
                      <div className="flex gap-1.5">
                        {guide.languages.map((lang) => (
                          <span
                            key={lang.code}
                            className="px-2 py-0.5 bg-[#2d5016]/10 text-[#2d5016] text-xs rounded-full"
                          >
                            {lang.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-[#7a7060] text-sm leading-relaxed mb-4 line-clamp-3">
                      {guide.bio}
                    </p>

                    <div className="mb-4">
                      <p className="text-xs font-semibold text-[#4a4535] mb-1.5">{t('guide_specialties')}:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {guide.specialties.map((s) => (
                          <span
                            key={s}
                            className="px-2 py-0.5 bg-[#faf7f0] text-[#7a7060] text-xs rounded-full"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <a
                      href={getWhatsAppLink(`Hi! I would like to book a tour with ${guide.name}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25d366] text-[#0b3d2a] text-sm font-semibold rounded-full hover:bg-[#1da851] transition-colors"
                    >
                      <MessageCircle size={16} />
                      {t('guide_book')} {guide.name.split(' ')[0]}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicle Info */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-2xl sm:text-3xl font-bold text-[#1a1a0f]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our Vehicle Fleet
            </h2>
            <p className="text-[#7a7060] mt-3 max-w-xl mx-auto">
              All our vehicles are modern, air-conditioned, and meticulously maintained for your comfort and safety.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { name: 'Comfortable Sedan', capacity: '1–3 people', icon: 'S' },
              { name: 'Premium SUV', capacity: '1–5 people', icon: 'M' },
              { name: 'Spacious Van', capacity: '6–12 people', icon: 'L' },
            ].map((vehicle) => (
              <div
                key={vehicle.name}
                className="p-6 bg-[#faf7f0] rounded-2xl text-center"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-[#2d5016] flex items-center justify-center text-white text-xl font-bold mb-4">
                  {vehicle.icon}
                </div>
                <h3 className="font-bold text-[#1a1a0f]">{vehicle.name}</h3>
                <p className="text-[#7a7060] text-sm mt-1">{vehicle.capacity}</p>
                <div className="flex justify-center gap-1 mt-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="text-[#e8a400] fill-[#e8a400]" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
