import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router';
import { useTranslation } from '@/hooks/useTranslation';
import { tours, getWhatsAppLink } from '@/data/tours';
import { destinations } from '@/data/destinations';
import { getTourDetailByTourId } from '@/data/tour-details';
import { getDestinationDetailById } from '@/data/destination-details';
import { getLocalizedDestinationCard } from '@/data/destination-i18n';
import { getLocalizedPath } from '@/i18n';
import { guides } from '@/data/guides';
import { reviews } from '@/data/reviews';
import { galleryImages } from '@/data/gallery';
import { yearsInBusiness } from '@/data/business';
import HeroInquiryBar from '@/components/HeroInquiryBar';
import OptimizedImage from '@/components/OptimizedImage';
import {
  Star, Users, Clock, Globe, MessageCircle,
  ChevronDown, ChevronRight, ChevronLeft, MapPin,
  Phone, Mail, Check, ArrowRight, Lock, DollarSign,
  Calendar
} from 'lucide-react';

/* ─── HERO SLIDESHOW ─── */
type HeroSlide = {
  image: string;
  webp: string;
  webpSrcSet?: string;
  mobileWebp?: string;
  mobileWebpSrcSet?: string;
  mobileObjectPosition: string;
  alt: string;
  width?: number;
  height?: number;
};

const desktopHeroSlides: HeroSlide[] = [
  {
    image: '/images/hero/petra-hero.jpg',
    webp: '/images/home/hero/petra-hero.webp',
    webpSrcSet: '/images/home/hero/petra-hero-480w.webp 480w, /images/home/hero/petra-hero-768w.webp 768w, /images/home/hero/petra-hero-1280w.webp 1280w',
    mobileWebp: '/images/home/hero/petra-treasury-mobile.webp',
    mobileWebpSrcSet: '/images/home/hero/petra-treasury-mobile-480w.webp 480w, /images/home/hero/petra-treasury-mobile-720w.webp 720w',
    mobileObjectPosition: 'max-[767px]:object-[50%_50%]',
    alt: 'Petra',
  },
  {
    image: '/images/wadi-rum-branded/wadi-rum-desert-panorama.jpg',
    webp: '/images/home/hero/wadi-rum-hero.webp',
    webpSrcSet: '/images/home/hero/wadi-rum-hero-480w.webp 480w, /images/home/hero/wadi-rum-hero-768w.webp 768w, /images/home/hero/wadi-rum-hero-1280w.webp 1280w',
    mobileWebp: '/images/home/hero/wadi-rum-hero-mobile.webp',
    mobileWebpSrcSet: '/images/home/hero/wadi-rum-hero-mobile-480w.webp 480w, /images/home/hero/wadi-rum-hero-mobile-768w.webp 768w',
    mobileObjectPosition: 'max-[767px]:object-[42%_50%]',
    alt: 'Wadi Rum',
  },
  {
    image: '/images/dead-sea-branded/dead-sea-resort-view-jordan.jpg',
    webp: '/images/home/hero/dead-sea-hero.webp',
    webpSrcSet: '/images/home/hero/dead-sea-hero-480w.webp 480w, /images/home/hero/dead-sea-hero-768w.webp 768w, /images/home/hero/dead-sea-hero-1280w.webp 1280w',
    mobileWebp: '/images/home/hero/dead-sea-hero-mobile.webp',
    mobileWebpSrcSet: '/images/home/hero/dead-sea-hero-mobile-480w.webp 480w, /images/home/hero/dead-sea-hero-mobile-768w.webp 768w',
    mobileObjectPosition: 'max-[767px]:object-[56%_50%]',
    alt: 'Dead Sea, Jordan',
  },
  {
    image: '/images/jerash-branded/jerash-colonnaded-street.jpg',
    webp: '/images/home/hero/jerash-hero.webp',
    webpSrcSet: '/images/home/hero/jerash-hero-480w.webp 480w, /images/home/hero/jerash-hero-768w.webp 768w, /images/home/hero/jerash-hero-1280w.webp 1280w',
    mobileWebp: '/images/home/hero/jerash-amphitheatre-mobile.webp',
    mobileWebpSrcSet: '/images/home/hero/jerash-amphitheatre-mobile-480w.webp 480w, /images/home/hero/jerash-amphitheatre-mobile-768w.webp 768w',
    mobileObjectPosition: 'max-[767px]:object-[50%_50%]',
    alt: 'Jerash',
  },
];

const mobileHeroSlides: HeroSlide[] = [
  {
    image: '/images/home/hero/petra-treasury-mobile.webp',
    webp: '/images/home/hero/petra-treasury-mobile.webp',
    mobileObjectPosition: 'max-[767px]:object-[50%_50%]',
    alt: 'The Treasury at Petra',
    width: 720,
    height: 1280,
  },
  {
    image: '/images/home/hero/jerash-amphitheatre-mobile.webp',
    webp: '/images/home/hero/jerash-amphitheatre-mobile.webp',
    mobileObjectPosition: 'max-[767px]:object-[50%_50%]',
    alt: 'The Roman theatre at Jerash',
    width: 784,
    height: 1168,
  },
  {
    image: '/images/home/hero/ajloun-castle-mobile.webp',
    webp: '/images/home/hero/ajloun-castle-mobile.webp',
    mobileObjectPosition: 'max-[767px]:object-[50%_50%]',
    alt: 'Ajloun Castle and the surrounding hills',
    width: 768,
    height: 1376,
  },
];

function HeroSection() {
  const { t } = useTranslation();
  const [isMobile, setIsMobile] = useState(false);
  const [slideState, setSlideState] = useState(() => ({
    desktop: { current: 0, loaded: new Set([0]) },
    mobile: { current: 0, loaded: new Set([0]) },
  }));
  const slides = isMobile ? mobileHeroSlides : desktopHeroSlides;
  const activeSlideState = isMobile ? slideState.mobile : slideState.desktop;
  const { current, loaded: loadedSlides } = activeSlideState;

  useEffect(() => {
    const breakpoint = window.matchMedia('(max-width: 767px)');
    const updateMobileState = () => setIsMobile(breakpoint.matches);
    updateMobileState();
    breakpoint.addEventListener('change', updateMobileState);
    return () => breakpoint.removeEventListener('change', updateMobileState);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideState((previous) => {
        const active = isMobile ? previous.mobile : previous.desktop;
        const slideCount = isMobile ? mobileHeroSlides.length : desktopHeroSlides.length;
        const next = (active.current + 1) % slideCount;
        const nextState = {
          current: next,
          loaded: active.loaded.has(next) ? active.loaded : new Set([...active.loaded, next]),
        };
        return isMobile
          ? { ...previous, mobile: nextState }
          : { ...previous, desktop: nextState };
      });
    }, 5000);
    return () => clearInterval(timer);
  }, [isMobile]);

  return (
    <section className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-[#1a1a0f] pt-16 max-[767px]:h-[100dvh] lg:pt-20">
      {/* Slides */}
      {slides.map((slide, i) => loadedSlides.has(i) && (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000 max-[767px]:bottom-auto max-[767px]:h-[100dvh]"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <picture className="block w-full h-full">
            {slide.mobileWebp && (
              <source
                media="(max-width: 767px)"
                srcSet={slide.mobileWebpSrcSet ?? slide.mobileWebp}
                sizes="100vw"
                type="image/webp"
              />
            )}
            <source srcSet={slide.webpSrcSet ?? slide.webp} sizes="100vw" type="image/webp" />
            <img
              src={slide.image}
              alt={slide.alt}
              width={slide.width ?? 1344}
              height={slide.height ?? 768}
              fetchPriority={i === 0 ? 'high' : 'low'}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding={i === 0 ? 'sync' : 'async'}
              className={`w-full h-full object-cover ${slide.mobileObjectPosition}`}
            />
          </picture>
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a0f]/80 via-[#1a1a0f]/50 to-[#1a1a0f]/30" />
      <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-[100dvh] bg-gradient-to-b from-transparent via-transparent to-[#1a1a0f] max-[767px]:block" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-start px-4 pb-8 pt-4 max-[767px]:pb-3 max-[767px]:pt-2 sm:items-center sm:px-6 sm:py-10 lg:px-8">
        <div className="w-full max-w-2xl">
          <span className="hidden px-4 py-1.5 bg-white/15 backdrop-blur-sm border border-white/30 rounded-full text-white text-sm font-medium mb-6 sm:inline-block">
            {t('hero_eyebrow')}
          </span>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-4 max-[767px]:mb-2"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            <span className="sm:hidden">{t('hero_mobile_title')}</span>
            <span className="hidden sm:block">
              {t('hero_title_1')}
              <br />
              {t('hero_title_2')}
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-white/85 mb-8 max-w-lg leading-relaxed max-[767px]:mb-3">
            <span className="sm:hidden">{t('hero_mobile_sub')}</span>
            <span className="hidden sm:inline">{t('hero_sub')}</span>
          </p>

          {/* Stats */}
          <div className="hidden flex-wrap gap-6 sm:flex sm:gap-8 sm:mb-8">
            {[
              { num: t('hero_stat_guests'), label: t('hero_stat_guests_label') },
              { num: t('hero_stat_destinations'), label: t('hero_stat_destinations_label') },
              { num: `${yearsInBusiness()}+`, label: t('hero_stat_experience_label') },
              { num: t('hero_stat_languages'), label: t('hero_stat_languages_label') },
            ].map((stat) => (
              <div key={stat.label}>
                <span className="block text-2xl sm:text-3xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {stat.num}
                </span>
                <span className="text-xs sm:text-sm text-white/70">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="hidden flex-wrap gap-3 sm:flex">
            <Link
              to="/tours"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#a04d1c] text-white font-semibold rounded-full hover:bg-[#8a4118] transition-all hover:scale-105"
            >
              {t('hero_cta_primary')}
              <ArrowRight size={18} />
            </Link>
            <a
              href={getWhatsAppLink('Hi! I am interested in booking a tour in Jordan')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#25d366] text-[#0b3d2a] font-semibold rounded-full hover:bg-[#1da851] transition-all hover:scale-105"
            >
              <MessageCircle size={18} />
              {t('hero_cta_secondary')}
            </a>
          </div>
        </div>
      </div>

      <HeroInquiryBar />

      {/* Slide indicators */}
      <div className="absolute right-4 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-2 max-[767px]:top-[50dvh] sm:right-8">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setSlideState((previous) => {
                const active = isMobile ? previous.mobile : previous.desktop;
                const selected = {
                  current: i,
                  loaded: active.loaded.has(i) ? active.loaded : new Set([...active.loaded, i]),
                };
                return isMobile
                  ? { ...previous, mobile: selected }
                  : { ...previous, desktop: selected };
              });
            }}
            aria-label={`Go to slide ${i + 1}`}
            className="p-2 flex items-center justify-center"
          >
            <span
              className={`block h-2.5 rounded-full transition-all ${
                i === current ? 'bg-white w-8' : 'bg-white/50 w-2.5'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}

/* ─── TRUST BAR ─── */
function TrustBar() {
  const { t } = useTranslation();
  const items = [
    { icon: Lock, label: t('trust_private') },
    { icon: Globe, label: t('trust_languages') },
    { icon: MessageCircle, label: t('trust_whatsapp') },
    { icon: DollarSign, label: t('trust_pricing') },
    { icon: Star, label: t('trust_rating') },
    { icon: Calendar, label: t('trust_available') },
  ];

  return (
    <section className="bg-[#2d5016] py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {items.map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-white/90">
              <item.icon size={16} className="text-[#e8d5a3] shrink-0" />
              <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FEATURED TOURS ─── */
function FeaturedTours() {
  const { t } = useTranslation();
  const featured = tours.filter((t) => t.popular).slice(0, 3);

  return (
    <section className="py-20 bg-[#faf7f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#a04d1c] text-sm font-semibold tracking-widest uppercase">
            {t('section_tours_eyebrow')}
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#1a1a0f] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('section_tours_title')}
          </h2>
          <p className="text-[#7a7060] mt-3 max-w-xl mx-auto">
            {t('section_tours_sub')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((tour) => {
            const detail = getTourDetailByTourId(tour.id);
            const tourHref = detail ? `/tours/${detail.slug}` : '/tours';
            return (
              <div
                key={tour.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <Link to={tourHref} className="relative h-52 overflow-hidden block">
                  <OptimizedImage
                    src={tour.image}
                    alt={tour.title}
                    width={1248}
                    height={832}
                    sizes="(max-width: 767px) calc(100vw - 32px), 33vw"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 bg-[#2d5016] text-white text-xs font-semibold rounded-full">
                    {t('tour_private')}
                  </span>
                </Link>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-[#7a7060] text-xs mb-2">
                    <Clock size={14} />
                    <span>{tour.duration} · {tour.durationHours} hrs</span>
                  </div>
                  <Link to={tourHref}>
                    <h3 className="font-bold text-[#1a1a0f] mb-2 group-hover:text-[#c0622a] transition-colors">
                      {tour.title}
                    </h3>
                  </Link>
                  <p className="text-[#7a7060] text-sm line-clamp-2 mb-4">
                    {tour.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-[#7a7060]">{t('tour_from')}</span>
                      <span className="text-xl font-bold text-[#c0622a] ml-1">${tour.price}</span>
                      <span className="text-xs text-[#7a7060] ml-1">{t('tour_per_person')}</span>
                    </div>
                    <a
                      href={getWhatsAppLink(tour.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-[#25d366] text-[#0b3d2a] text-sm font-semibold rounded-full hover:bg-[#1da851] transition-colors"
                    >
                      {t('tour_book_whatsapp')}
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/tours"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#2d5016] text-[#2d5016] font-semibold rounded-full hover:bg-[#2d5016] hover:text-white transition-all"
          >
            {t('view_all_tours')}
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── WHY CHOOSE US ─── */
function WhyChooseUs() {
  const { t } = useTranslation();
  const reasons = [
    { icon: MapPin, title: t('why_1_title'), desc: t('why_1_desc') },
    { icon: Users, title: t('why_2_title'), desc: t('why_2_desc') },
    { icon: DollarSign, title: t('why_3_title'), desc: t('why_3_desc') },
    { icon: Globe, title: t('why_4_title'), desc: t('why_4_desc') },
    { icon: Calendar, title: t('why_5_title'), desc: t('why_5_desc') },
    { icon: MessageCircle, title: t('why_6_title'), desc: t('why_6_desc') },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#a04d1c] text-sm font-semibold tracking-widest uppercase">
            {t('section_why_eyebrow')}
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#1a1a0f] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('section_why_title')}
          </h2>
          <p className="text-[#7a7060] mt-3 max-w-xl mx-auto">
            {t('section_why_sub')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="p-6 rounded-2xl bg-[#faf7f0] hover:bg-[#f5edd8] transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-[#2d5016] flex items-center justify-center mb-4">
                <reason.icon size={22} className="text-[#e8d5a3]" />
              </div>
              <h3 className="font-bold text-[#1a1a0f] mb-2">{reason.title}</h3>
              <p className="text-[#7a7060] text-sm leading-relaxed">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── DESTINATIONS PREVIEW ─── */
function DestinationsPreview() {
  const { t, lang } = useTranslation();
  const featured = destinations.slice(0, 6);

  return (
    <section className="py-20 bg-[#faf7f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#a04d1c] text-sm font-semibold tracking-widest uppercase">
            {t('section_destinations_eyebrow')}
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#1a1a0f] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('section_destinations_title')}
          </h2>
          <p className="text-[#7a7060] mt-3 max-w-xl mx-auto">
            {t('section_destinations_sub')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((dest) => {
            const detail = getDestinationDetailById(dest.id);
            const destHref = getLocalizedPath(detail ? `/destinations/${detail.slug}` : '/destinations', lang);
            const localized = getLocalizedDestinationCard(detail?.slug ?? dest.id, lang, {
              name: dest.name,
              tagline: dest.tagline,
              tags: dest.tags,
            });
            return (
            <Link
              key={dest.id}
              to={destHref}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden"
            >
              <OptimizedImage
                src={dest.image}
                alt={localized.name}
                width={960}
                height={720}
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a0f]/80 via-[#1a1a0f]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex gap-2 mb-2">
                  {localized.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-[#a04d1c] text-white text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {localized.name}
                </h3>
                <p className="text-white/80 text-sm mt-1 line-clamp-1">{localized.tagline}</p>
              </div>
            </Link>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link
            to={getLocalizedPath('/destinations', lang)}
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#2d5016] text-[#2d5016] font-semibold rounded-full hover:bg-[#2d5016] hover:text-white transition-all"
          >
            {t('view_all_destinations')}
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── CUSTOM TOUR CTA ─── */
function CustomTourCTA() {
  const { t } = useTranslation();

  return (
    <section
      className="relative py-24 overflow-hidden"
      style={{
        backgroundImage: 'url(/images/wadi-rum-branded/wadi-rum-desert-panorama.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-[#1a1a0f]/75" />
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-[#e8d5a3] text-sm font-semibold tracking-widest uppercase">
          TAILOR-MADE
        </span>
        <h2
          className="text-3xl sm:text-4xl font-bold text-white mt-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {t('section_custom_title')}
        </h2>
        <p className="text-white/80 mt-4 text-lg">
          {t('section_custom_sub')}
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-8 mb-10">
          {[t('custom_any_duration'), t('custom_any_destinations'), t('custom_any_group'), t('custom_any_budget')].map((item) => (
            <span key={item} className="flex items-center gap-1.5 text-white/90 text-sm">
              <Check size={16} className="text-[#25d366]" />
              {item}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/custom-tour"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#a04d1c] text-white font-semibold rounded-full hover:bg-[#8a4118] transition-all hover:scale-105"
          >
            {t('section_custom_cta')}
            <ArrowRight size={18} />
          </Link>
          <a
            href={getWhatsAppLink('Hi! I want to create a custom Jordan tour. Can you help me plan?')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#25d366] text-[#0b3d2a] font-semibold rounded-full hover:bg-[#1da851] transition-all hover:scale-105"
          >
            <MessageCircle size={18} />
            {t('section_custom_whatsapp')}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── GUIDES PREVIEW ─── */
function GuidesPreview() {
  const { t } = useTranslation();
  const featured = guides.slice(0, 3);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#a04d1c] text-sm font-semibold tracking-widest uppercase">
            {t('section_guides_eyebrow')}
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#1a1a0f] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('section_guides_title')}
          </h2>
          <p className="text-[#7a7060] mt-3 max-w-xl mx-auto">
            {t('section_guides_sub')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((guide) => (
            <div
              key={guide.id}
              className="bg-[#faf7f0] rounded-2xl overflow-hidden"
            >
              <div className="h-72 overflow-hidden">
                <OptimizedImage
                  src={guide.image}
                  alt={guide.name}
                  width={960}
                  height={720}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-[#1a1a0f] text-lg">{guide.name}</h3>
                <p className="text-[#a04d1c] text-sm font-medium">{guide.title}</p>
                <p className="text-[#7a7060] text-xs mt-1">
                  {guide.experience} {t('guide_experience')} · {guide.languages.map((l) => l.name).join(', ')}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {guide.specialties.slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 bg-[#2d5016]/10 text-[#2d5016] text-xs rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <a
                  href={getWhatsAppLink(`Hi! I would like to book a tour with ${guide.name}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block text-center px-4 py-2.5 bg-[#25d366] text-[#0b3d2a] text-sm font-semibold rounded-full hover:bg-[#1da851] transition-colors"
                >
                  {t('guide_book')} {guide.name.split(' ')[0]}
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/guides"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#2d5016] text-[#2d5016] font-semibold rounded-full hover:bg-[#2d5016] hover:text-white transition-all"
          >
            {t('meet_all_guides')}
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── REVIEWS ─── */
function ReviewsSection() {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((p) => (p + 1) % reviews.length), []);
  const prev = useCallback(() => setCurrent((p) => (p - 1 + reviews.length) % reviews.length), []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const review = reviews[current];

  return (
    <section className="py-20 bg-[#faf7f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#a04d1c] text-sm font-semibold tracking-widest uppercase">
            {t('section_reviews_eyebrow')}
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#1a1a0f] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('section_reviews_title')}
          </h2>
          <div className="flex items-center justify-center gap-2 mt-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="text-[#e8a400] fill-[#e8a400]" />
              ))}
            </div>
            <span className="text-[#7a7060] text-sm">{t('reviews_rating')}</span>
          </div>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-md">
            <div className="flex gap-1 mb-4">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} size={18} className="text-[#e8a400] fill-[#e8a400]" />
              ))}
            </div>
            <p className="text-[#4a4535] text-lg leading-relaxed mb-6 italic">
              &ldquo;{review.text}&rdquo;
            </p>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-[#1a1a0f]">{review.name}</p>
                <p className="text-[#7a7060] text-sm">{review.country} · {review.tour}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={prev}
                  aria-label="Previous review"
                  className="w-10 h-10 rounded-full border border-[#e8d5a3] flex items-center justify-center hover:bg-[#2d5016] hover:text-white hover:border-[#2d5016] transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={next}
                  aria-label="Next review"
                  className="w-10 h-10 rounded-full border border-[#e8d5a3] flex items-center justify-center hover:bg-[#2d5016] hover:text-white hover:border-[#2d5016] transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to review ${i + 1}`}
                className="p-2 flex items-center justify-center"
              >
                <span
                  className={`block h-2 rounded-full transition-all ${
                    i === current ? 'bg-[#a04d1c] w-6' : 'bg-[#e8d5a3] w-2'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── GALLERY PREVIEW ─── */
function GalleryPreview() {
  const { t } = useTranslation();
  const images = galleryImages.slice(0, 8);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-[#a04d1c] text-sm font-semibold tracking-widest uppercase">
            {t('section_gallery_eyebrow')}
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#1a1a0f] mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('section_gallery_title')}
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {images.map((img, i) => (
            <Link
              key={img.id}
              to="/gallery"
              className={`group relative overflow-hidden rounded-xl ${
                i === 0 || i === 5 ? 'row-span-2' : ''
              }`}
            >
              <OptimizedImage
                src={img.src}
                alt={img.alt}
                width={640}
                height={480}
                sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                style={{ minHeight: i === 0 || i === 5 ? '320px' : '150px' }}
              />
              <div className="absolute inset-0 bg-[#1a1a0f]/0 group-hover:bg-[#1a1a0f]/40 transition-colors flex items-end">
                <span className="text-white text-sm font-medium p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  {img.location}
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#2d5016] text-[#2d5016] font-semibold rounded-full hover:bg-[#2d5016] hover:text-white transition-all"
          >
            {t('view_full_gallery')}
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ ─── */
function FAQSection() {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: t('faq_1_q'), a: t('faq_1_a') },
    { q: t('faq_2_q'), a: t('faq_2_a') },
    { q: t('faq_3_q'), a: t('faq_3_a') },
    { q: t('faq_4_q'), a: t('faq_4_a') },
    { q: t('faq_5_q'), a: t('faq_5_a') },
    { q: t('faq_6_q'), a: t('faq_6_a') },
    { q: t('faq_7_q'), a: t('faq_7_a') },
    { q: t('faq_8_q'), a: t('faq_8_a') },
    { q: t('faq_9_q'), a: t('faq_9_a') },
    { q: t('faq_10_q'), a: t('faq_10_a') },
  ];

  return (
    <section className="py-20 bg-[#faf7f0]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#1a1a0f]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {t('section_faq_title')}
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-semibold text-[#1a1a0f] pr-4">{faq.q}</span>
                <ChevronDown
                  size={20}
                  className={`shrink-0 text-[#7a7060] transition-transform ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <p className="px-5 pb-5 text-[#7a7060] leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CONTACT CTA ─── */
function ContactCTA() {
  const { t } = useTranslation();

  return (
    <section className="py-20 bg-[#2d5016]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2
              className="text-3xl sm:text-4xl font-bold text-white"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {t('section_contact_title')}
            </h2>
            <p className="text-white/80 mt-4 text-lg">
              {t('section_contact_sub')}
            </p>

            <div className="mt-8 space-y-4">
              <a
                href="https://wa.me/962796544443"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-[#25d366] flex items-center justify-center shrink-0">
                  <MessageCircle size={22} className="text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold">{t('contact_whatsapp_label')}</p>
                  <p className="text-white/85 text-sm">{t('contact_whatsapp_note')}</p>
                </div>
              </a>

              <a
                href="tel:+962796544443"
                className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-[#a04d1c] flex items-center justify-center shrink-0">
                  <Phone size={22} className="text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold">{t('contact_phone_label')}</p>
                  <p className="text-white/85 text-sm">+962 79 654 4443</p>
                </div>
              </a>

              <a
                href="mailto:info@bestmemories.tours"
                className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-[#a04d1c] flex items-center justify-center shrink-0">
                  <Mail size={22} className="text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold">{t('contact_email_label')}</p>
                  <p className="text-white/85 text-sm">info@bestmemories.tours</p>
                </div>
              </a>
            </div>
          </div>

          {/* Quick Form */}
          <div className="bg-white rounded-2xl p-8">
            <h3 className="text-xl font-bold text-[#1a1a0f] mb-6">{t('form_title')}</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const data = new FormData(form);
                const msg = `Hi! I would like to inquire about a tour. Name: ${data.get('name')}, Tour: ${data.get('tour')}, Date: ${data.get('date')}, Group: ${data.get('group')}`;
                window.open(getWhatsAppLink(msg), '_blank');
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('form_name')}</label>
                <input
                  name="name"
                  type="text"
                  aria-label={t('form_name')}
                  placeholder={t('form_name_placeholder')}
                  required
                  className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('form_contact')}</label>
                <input
                  name="contact"
                  type="text"
                  aria-label={t('form_contact')}
                  placeholder={t('form_contact_placeholder')}
                  required
                  className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('form_tour')}</label>
                  <select
                    name="tour"
                    aria-label={t('form_tour')}
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                  >
                    <option>{t('form_tour_select')}</option>
                    {tours.map((tour) => (
                      <option key={tour.id} value={tour.title}>{tour.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('form_date')}</label>
                  <input
                    name="date"
                    type="date"
                    aria-label={t('form_date')}
                    className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('form_group_size')}</label>
                <select
                  name="group"
                  aria-label={t('form_group_size')}
                  className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0]"
                >
                  <option>{t('form_group_1_2')}</option>
                  <option>{t('form_group_3_5')}</option>
                  <option>{t('form_group_6_10')}</option>
                  <option>{t('form_group_10plus')}</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#4a4535] mb-1">{t('form_message')}</label>
                <textarea
                  name="message"
                  aria-label={t('form_message')}
                  rows={3}
                  placeholder={t('form_message_placeholder')}
                  className="w-full px-4 py-2.5 border border-[#e0d5c5] rounded-lg focus:outline-none focus:border-[#2d5016] bg-[#faf7f0] resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-[#a04d1c] text-white font-semibold rounded-full hover:bg-[#8a4118] transition-colors"
              >
                {t('form_submit')}
              </button>
              <p className="text-center text-[#7a7060] text-xs">
                {t('form_or_whatsapp')}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── CULINARY PREVIEW ─── */
function CulinaryPreview() {
  const { t } = useTranslation();
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="grid grid-cols-2 gap-4">
            <OptimizedImage
              src="/images/culinary/mansaf.png"
              alt="Traditional Jordanian mansaf"
              width={640}
              height={448}
              className="rounded-2xl shadow-md w-full h-44 sm:h-56 object-cover"
            />
            <OptimizedImage
              src="/images/culinary/knafeh.png"
              alt="Knafeh dessert"
              width={640}
              height={448}
              className="rounded-2xl shadow-md w-full h-44 sm:h-56 object-cover mt-6"
            />
            <OptimizedImage
              src="/images/culinary/zarb.png"
              alt="Bedouin zarb feast"
              width={640}
              height={448}
              className="rounded-2xl shadow-md w-full h-44 sm:h-56 object-cover"
            />
            <OptimizedImage
              src="/images/culinary/mezze.png"
              alt="Levantine mezze spread"
              width={640}
              height={448}
              className="rounded-2xl shadow-md w-full h-44 sm:h-56 object-cover mt-6"
            />
          </div>
          <div>
            <p className="text-[#a04d1c] font-semibold text-sm uppercase tracking-wider mb-2">
              {t('home_culinary_eyebrow')}
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#1a1a0f] mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {t('home_culinary_title')}
            </h2>
            <p className="text-[#7a7060] leading-relaxed mb-8">{t('home_culinary_sub')}</p>
            <Link
              to="/culinary-experiences"
              className="inline-block px-8 py-3 bg-[#2d5016] text-white font-semibold rounded-full hover:bg-[#3d6b1f] transition-colors"
            >
              {t('home_culinary_cta')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── HOME PAGE ─── */
export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <FeaturedTours />
      <WhyChooseUs />
      <DestinationsPreview />
      <CulinaryPreview />
      <CustomTourCTA />
      <GuidesPreview />
      <ReviewsSection />
      <GalleryPreview />
      <FAQSection />
      <ContactCTA />
    </>
  );
}
