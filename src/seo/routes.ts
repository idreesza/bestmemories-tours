import { BUSINESS, yearsInBusiness } from '@/data/business';
import { tours } from '@/data/tours';
import { tourDetails } from '@/data/tour-details';
import { destinations } from '@/data/destinations';
import { destinationDetails } from '@/data/destination-details';
import { guides } from '@/data/guides';
import { blogPosts } from '@/data/blog';
import { en } from '@/i18n/en';
import { ar } from '@/i18n/ar';

const B = BUSINESS.domain;

export interface SeoRoute {
  path: string;
  title: string;
  description: string;
  image: string;
  noindex?: boolean;
  breadcrumbName?: string;
  breadcrumbs?: { name: string; path: string }[];
  lang?: 'en' | 'ar';
  hreflang?: { en: string; ar: string };
  extraNodes?: object[];
}

const AGGREGATE_RATING = {
  '@type': 'AggregateRating',
  ratingValue: '4.9',
  reviewCount: '120',
  bestRating: '5',
  worstRating: '1',
};

const businessNode = {
  '@type': 'TouristInformationCenter',
  '@id': `${B}/#business`,
  name: BUSINESS.name,
  alternateName: BUSINESS.shortName,
  description: `Private tour guides and drivers serving all Jordan destinations for ${yearsInBusiness()}+ years. Petra, Wadi Rum, Dead Sea, Jerash, Amman and beyond.`,
  url: `${B}/`,
  telephone: BUSINESS.phoneE164,
  email: BUSINESS.email,
  foundingDate: String(BUSINESS.foundingYear),
  address: {
    '@type': 'PostalAddress',
    addressLocality: BUSINESS.city,
    addressCountry: BUSINESS.countryCode,
  },
  geo: { '@type': 'GeoCoordinates', latitude: '31.9454', longitude: '35.9284' },
  hasMap: 'https://maps.google.com/?cid=18175275683528544661',
  currenciesAccepted: 'USD, JOD',
  paymentAccepted: 'Cash, Bank Transfer, WhatsApp Booking',
  touristType: ['Family', 'Couples', 'Solo Traveler', 'Groups'],
  areaServed: { '@type': 'Country', name: BUSINESS.country },
  availableLanguage: BUSINESS.languagesSpoken,
  openingHours: BUSINESS.openingHours,
  priceRange: '$$',
  image: `${B}/images/hero/petra-hero.jpg`,
  sameAs: BUSINESS.sameAs,
  aggregateRating: AGGREGATE_RATING,
};

const websiteNode = {
  '@type': 'WebSite',
  '@id': `${B}/#website`,
  url: `${B}/`,
  name: BUSINESS.shortName,
  publisher: { '@id': `${B}/#business` },
  inLanguage: 'en',
};

function faqPageNode(pageUrl: string, faqs: { q: string; a: string }[]): object {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function buildSchema(route: SeoRoute): object {
  const pageUrl = route.path === '/' ? `${B}/` : `${B}${route.path}`;
  const graph: object[] = [
    businessNode,
    websiteNode,
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: route.title,
      description: route.description,
      isPartOf: { '@id': `${B}/#website` },
      about: { '@id': `${B}/#business` },
      inLanguage: route.lang ?? 'en',
      primaryImageOfPage: `${B}${route.image}`,
    },
  ];

  // BreadcrumbList — every page, including the homepage
  const crumbs: { name: string; item: string }[] = [{ name: 'Home', item: `${B}/` }];
  if (route.breadcrumbs) {
    for (const c of route.breadcrumbs) {
      crumbs.push({ name: c.name, item: c.path === '/' ? `${B}/` : `${B}${c.path}` });
    }
  } else if (route.path !== '/' && route.breadcrumbName) {
    crumbs.push({ name: route.breadcrumbName, item: pageUrl });
  }
  graph.push({
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.item,
    })),
  });

  if (route.extraNodes) {
    graph.push(...route.extraNodes);
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

/* ── Homepage FAQ (mirrors the FAQ accordion rendered on the homepage) ── */
const homeFaqs = Array.from({ length: 10 }, (_, i) => ({
  q: (en as Record<string, string>)[`faq_${i + 1}_q`],
  a: (en as Record<string, string>)[`faq_${i + 1}_a`],
})).filter((f) => f.q && f.a);

const homeFaqsAr = Array.from({ length: 10 }, (_, i) => ({
  q: (ar as Record<string, string>)[`faq_${i + 1}_q`],
  a: (ar as Record<string, string>)[`faq_${i + 1}_a`],
})).filter((f) => f.q && f.a);

/* ── Static routes ── */
const staticRoutes: SeoRoute[] = [
  {
    path: '/',
    title: 'Private Jordan Tours with Local Guides & Drivers | Best Memories',
    description: `Private Jordan tours with licensed local guides and drivers — ${yearsInBusiness()}+ years of experience. Petra, Wadi Rum, Dead Sea, Jerash and more. Book by WhatsApp in minutes.`,
    image: '/images/hero/petra-hero.jpg',
    hreflang: { en: '/', ar: '/ar' },
    extraNodes: [faqPageNode(`${B}/`, homeFaqs)],
  },
  {
    path: '/tours',
    title: 'Jordan Tour Packages & Day Trips — Petra, Wadi Rum, Dead Sea',
    description: 'Browse private Jordan tour packages: Petra day trips, Wadi Rum desert safaris, Dead Sea escapes, Jerash and multi-day itineraries. Transparent pricing, instant WhatsApp booking.',
    image: '/images/tours/petra-full-day.jpg',
    breadcrumbName: 'Tours',
    hreflang: { en: '/tours', ar: '/ar/tours' },
  },
  {
    path: '/destinations',
    title: 'Jordan Destinations — Petra, Wadi Rum, Dead Sea & More',
    description: 'Explore 15+ destinations across Jordan with a private guide: Petra, Wadi Rum, the Dead Sea, Jerash, Amman, Aqaba, Madaba, Mount Nebo, Dana and beyond.',
    image: '/images/destinations/wadi-rum.jpg',
    breadcrumbName: 'Destinations',
    hreflang: { en: '/destinations', ar: '/ar/destinations' },
  },
  {
    path: '/guides',
    title: 'Licensed Jordan Tour Guides & Private Drivers | Best Memories',
    description: 'Meet our licensed Jordan tour guides and professional drivers. Fluent in 7 languages — English, Arabic, French, Spanish, Chinese, Italian and Portuguese.',
    image: '/images/hero/petra-hero.jpg',
    breadcrumbName: 'Guides',
    extraNodes: guides.map((g) => ({
      '@type': 'Person',
      '@id': `${B}/guides#${g.id}`,
      name: g.name,
      jobTitle: g.title,
      worksFor: { '@id': `${B}/#business` },
      knowsLanguage: g.languages.map((l) => l.name),
      description: `${g.experience} years experience. ${g.specialties.join(', ')}.`,
      image: `${B}${g.image}`,
    })),
  },
  {
    path: '/gallery',
    title: 'Jordan Travel Photo Gallery — Petra, Wadi Rum, Dead Sea',
    description: 'Photos from our private tours across Jordan: Petra Treasury, Wadi Rum desert camps, Dead Sea shores, Jerash ruins, Amman Citadel, Aqaba reefs and more.',
    image: '/images/hero/wadi-rum-hero.jpg',
    breadcrumbName: 'Gallery',
  },
  {
    path: '/contact',
    title: 'Contact Best Memories — Book a Private Jordan Tour',
    description: `Contact Best Memories Tour Guides & Drivers in Amman, Jordan. WhatsApp ${BUSINESS.phoneDisplay} or email ${BUSINESS.email} for a fast, personalized tour quote.`,
    image: '/images/hero/petra-hero.jpg',
    breadcrumbName: 'Contact',
    hreflang: { en: '/contact', ar: '/ar/contact' },
  },
  {
    path: '/custom-tour',
    title: 'Build a Custom Jordan Tour Itinerary | Best Memories',
    description: 'Design your own private Jordan itinerary — choose destinations, dates and pace, and get a personalized quote from a local guide within minutes on WhatsApp.',
    image: '/images/hero/dead-sea-hero.jpg',
    breadcrumbName: 'Custom Tour',
  },
  {
    path: '/login',
    title: 'Sign In | Best Memories',
    description: 'Sign in to Best Memories Tour Guides & Drivers.',
    image: '/images/hero/petra-hero.jpg',
    noindex: true,
    breadcrumbName: 'Sign In',
  },
];

/* ── Tour detail routes: TouristTrip + FAQPage + 3-level breadcrumb ── */
const tourRoutes: SeoRoute[] = tourDetails.flatMap((detail) => {
  const tour = tours.find((t) => t.id === detail.tourId);
  if (!tour) return [];
  const pageUrl = `${B}/tours/${detail.slug}`;
  return [
    {
      path: `/tours/${detail.slug}`,
      title: detail.seoTitle,
      description: detail.metaDescription,
      image: tour.image,
      breadcrumbs: [
        { name: 'Tours', path: '/tours' },
        { name: tour.title, path: `/tours/${detail.slug}` },
      ],
      extraNodes: [
        {
          '@type': 'TouristTrip',
          '@id': `${pageUrl}#trip`,
          name: tour.title,
          description: detail.metaDescription,
          url: pageUrl,
          image: `${B}${tour.image}`,
          touristType: detail.tourType,
          itinerary: {
            '@type': 'ItemList',
            itemListElement: tour.highlights.map((h, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: h,
            })),
          },
          offers: {
            '@type': 'Offer',
            price: String(tour.price),
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            url: pageUrl,
          },
          provider: {
            '@type': 'TouristInformationCenter',
            '@id': `${B}/#business`,
            name: BUSINESS.name,
            url: `${B}/`,
          },
          aggregateRating: AGGREGATE_RATING,
        },
        faqPageNode(pageUrl, detail.faqs),
      ],
    },
  ];
});

/* ── Destination detail routes: TouristAttraction + 3-level breadcrumb ── */
const destinationRoutes: SeoRoute[] = destinationDetails.flatMap((detail) => {
  const dest = destinations.find((d) => d.id === detail.destinationId);
  if (!dest) return [];
  const pageUrl = `${B}/destinations/${detail.slug}`;
  return [
    {
      path: `/destinations/${detail.slug}`,
      title: detail.seoTitle,
      description: detail.metaDescription,
      image: dest.image,
      breadcrumbs: [
        { name: 'Destinations', path: '/destinations' },
        { name: dest.name, path: `/destinations/${detail.slug}` },
      ],
      extraNodes: [
        {
          '@type': 'TouristAttraction',
          '@id': `${pageUrl}#attraction`,
          name: dest.name,
          description: detail.metaDescription,
          url: pageUrl,
          image: `${B}${dest.image}`,
          touristType: dest.tags,
          isAccessibleForFree: false,
          containedInPlace: { '@type': 'Country', name: BUSINESS.country },
        },
      ],
    },
  ];
});

/* ── Blog routes: listing + BlogPosting per article ── */
const blogRoutes: SeoRoute[] = [
  {
    path: '/blog',
    title: 'Jordan Travel Blog — Tips, Guides & Inspiration | Best Memories',
    description: 'Travel tips, destination guides, and insider advice for visiting Jordan. Written by local guides with 15+ years of experience.',
    image: '/images/hero/petra-hero.jpg',
    breadcrumbName: 'Blog',
  },
  ...blogPosts.map((post) => {
    const pageUrl = `${B}/blog/${post.slug}`;
    return {
      path: `/blog/${post.slug}`,
      title: post.seoTitle,
      description: post.metaDescription,
      image: post.image,
      breadcrumbs: [
        { name: 'Blog', path: '/blog' },
        { name: post.title, path: `/blog/${post.slug}` },
      ],
      extraNodes: [
        {
          '@type': 'BlogPosting',
          '@id': `${pageUrl}#article`,
          headline: post.title,
          description: post.metaDescription,
          image: `${B}${post.image}`,
          datePublished: post.date,
          dateModified: post.date,
          url: pageUrl,
          mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
          author: { '@id': `${B}/#business` },
          publisher: { '@id': `${B}/#business` },
          inLanguage: 'en',
        },
      ],
    } satisfies SeoRoute;
  }),
];

/* ── Arabic routes (RTL, hreflang-paired with English equivalents) ── */
const arabicRoutes: SeoRoute[] = [
  {
    path: '/ar',
    title: 'جولات خاصة في الأردن مع مرشدين وسائقين محليين | بيست ميموريز',
    description: 'جولات خاصة في الأردن مع مرشدين سياحيين مرخصين. بتراء، وادي رم، البحر الميت، جرش والمزيد. احجز عبر واتساب في دقائق.',
    image: '/images/hero/petra-hero.jpg',
    lang: 'ar',
    breadcrumbName: 'الرئيسية',
    hreflang: { en: '/', ar: '/ar' },
    extraNodes: [faqPageNode(`${B}/ar`, homeFaqsAr)],
  },
  {
    path: '/ar/tours',
    title: 'باقات جولات الأردن — بتراء، وادي رم، البحر الميت | بيست ميموريز',
    description: 'جميع جولاتنا الخاصة في الأردن: بتراء، وادي رم، البحر الميت، جرش، عمّان وأكثر. جولات خاصة بالكامل مع مرشدين محترفين.',
    image: '/images/tours/petra-full-day.jpg',
    lang: 'ar',
    breadcrumbName: 'الجولات',
    hreflang: { en: '/tours', ar: '/ar/tours' },
  },
  {
    path: '/ar/destinations',
    title: 'وجهات الأردن السياحية — بتراء، وادي رم، البحر الميت والمزيد | بيست ميموريز',
    description: 'استكشف أجمل وجهات الأردن مع مرشد خاص: بتراء، وادي رم، البحر الميت، جرش، عمّان، العقبة وأكثر من 15 وجهة.',
    image: '/images/destinations/wadi-rum.jpg',
    lang: 'ar',
    breadcrumbName: 'الوجهات',
    hreflang: { en: '/destinations', ar: '/ar/destinations' },
  },
  {
    path: '/ar/contact',
    title: 'تواصل معنا — احجز جولة خاصة في الأردن | بيست ميموريز',
    description: 'تواصل مع بيست ميموريز في عمّان، الأردن. واتساب +962 79 654 4443 أو راسلنا على info@bestmemories.tours للحصول على عرض سعر سريع.',
    image: '/images/hero/petra-hero.jpg',
    lang: 'ar',
    breadcrumbName: 'تواصل معنا',
    hreflang: { en: '/contact', ar: '/ar/contact' },
  },
];

export const seoRoutes: SeoRoute[] = [
  ...staticRoutes,
  ...tourRoutes,
  ...destinationRoutes,
  ...blogRoutes,
  ...arabicRoutes,
];

export const notFoundRoute: SeoRoute = {
  path: '/404',
  title: 'Page Not Found | Best Memories',
  description: 'The page you are looking for does not exist. Explore private Jordan tours from Best Memories instead.',
  image: '/images/hero/petra-hero.jpg',
  noindex: true,
  breadcrumbName: 'Not Found',
};
