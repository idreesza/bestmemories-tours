import { BUSINESS, yearsInBusiness } from '@/data/business';

const B = BUSINESS.domain;

export interface SeoRoute {
  path: string;
  title: string;
  description: string;
  image: string;
  noindex?: boolean;
  breadcrumbName?: string;
}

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
  areaServed: { '@type': 'Country', name: BUSINESS.country },
  availableLanguage: BUSINESS.languagesSpoken,
  openingHours: BUSINESS.openingHours,
  priceRange: '$$',
  image: `${B}/images/hero/petra-hero.jpg`,
  sameAs: BUSINESS.sameAs,
};

const websiteNode = {
  '@type': 'WebSite',
  '@id': `${B}/#website`,
  url: `${B}/`,
  name: BUSINESS.shortName,
  publisher: { '@id': `${B}/#business` },
  inLanguage: 'en',
};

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
      inLanguage: 'en',
      primaryImageOfPage: `${B}${route.image}`,
    },
  ];
  if (route.path !== '/' && route.breadcrumbName) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${B}/` },
        { '@type': 'ListItem', position: 2, name: route.breadcrumbName, item: pageUrl },
      ],
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export const seoRoutes: SeoRoute[] = [
  {
    path: '/',
    title: 'Private Jordan Tours with Local Guides & Drivers | Best Memories',
    description: `Private Jordan tours with licensed local guides and drivers — ${yearsInBusiness()}+ years of experience. Petra, Wadi Rum, Dead Sea, Jerash and more. Book by WhatsApp in minutes.`,
    image: '/images/hero/petra-hero.jpg',
  },
  {
    path: '/tours',
    title: 'Jordan Tour Packages & Day Trips — Petra, Wadi Rum, Dead Sea',
    description: 'Browse private Jordan tour packages: Petra day trips, Wadi Rum desert safaris, Dead Sea escapes, Jerash and multi-day itineraries. Transparent pricing, instant WhatsApp booking.',
    image: '/images/tours/petra-full-day.jpg',
    breadcrumbName: 'Tours',
  },
  {
    path: '/destinations',
    title: 'Jordan Destinations — Petra, Wadi Rum, Dead Sea & More',
    description: 'Explore 15+ destinations across Jordan with a private guide: Petra, Wadi Rum, the Dead Sea, Jerash, Amman, Aqaba, Madaba, Mount Nebo, Dana and beyond.',
    image: '/images/destinations/wadi-rum.jpg',
    breadcrumbName: 'Destinations',
  },
  {
    path: '/guides',
    title: 'Licensed Jordan Tour Guides & Private Drivers | Best Memories',
    description: 'Meet our licensed Jordan tour guides and professional drivers. Fluent in 7 languages — English, Arabic, French, Spanish, Chinese, Italian and Portuguese.',
    image: '/images/hero/petra-hero.jpg',
    breadcrumbName: 'Guides',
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

export const notFoundRoute: SeoRoute = {
  path: '/404',
  title: 'Page Not Found | Best Memories',
  description: 'The page you are looking for does not exist. Explore private Jordan tours from Best Memories instead.',
  image: '/images/hero/petra-hero.jpg',
  noindex: true,
  breadcrumbName: 'Not Found',
};
