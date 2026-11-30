import { BUSINESS, yearsInBusiness } from '@/data/business';
import { tours } from '@/data/tours';
import { tourDetails } from '@/data/tour-details';
import { destinations } from '@/data/destinations';
import { destinationDetails } from '@/data/destination-details';
import { guides } from '@/data/guides';
import { blogPosts } from '@/data/blog';
import { getLocalizedBlogPost, hasLocalizedBlogBody } from '@/data/blog-i18n';
import {
  getLocalizedDestinationDetail,
  hasLocalizedDestinationDetail,
} from '@/data/destination-i18n';
import { legalPages } from '@/data/legal';
import { adventures, adventureCategories } from '@/data/adventures';
import { getLocalizedAdventure } from '@/data/adventure-i18n';
import { localePrefixes, type Language } from '@/i18n';
import { translations } from '@/i18n/catalog';
import { galleryImages } from '@/data/gallery';
import { allFaqs, getAllFaqs } from '@/data/faqs';
import { en } from '@/i18n/en';
import { ar } from '@/i18n/ar';
import { jordanMapFaqs } from '@/data/jordan-map';

const B = BUSINESS.domain;

export interface SeoRoute {
  path: string;
  title: string;
  description: string;
  image: string;
  noindex?: boolean;
  breadcrumbName?: string;
  breadcrumbs?: { name: string; path: string }[];
  lang?: Language;
  /** Maps every language that has a real URL for this page to its path. */
  hreflang?: Partial<Record<Language, string>>;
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
  areaServed: { '@type': 'Country', name: BUSINESS.country },
  openingHours: BUSINESS.openingHours,
  priceRange: '$$',
  image: `${B}/images/hero/petra-hero.jpg`,
  logo: `${B}/icon-512.png`,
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
    extraNodes: [faqPageNode(`${B}/`, homeFaqs)],
  },
  {
    path: '/tours',
    title: 'Jordan Tour Packages & Day Trips — Petra, Wadi Rum, Dead Sea',
    description: 'Browse private Jordan tour packages: Petra day trips, Wadi Rum desert safaris, Dead Sea escapes, Jerash and multi-day itineraries. Transparent pricing, instant WhatsApp booking.',
    image: '/images/tours/petra-full-day.jpg',
    breadcrumbName: 'Tours',
    extraNodes: [
      {
        '@type': 'CollectionPage',
        '@id': `${B}/tours#collection`,
        name: 'Jordan Tour Packages & Day Trips',
        url: `${B}/tours`,
        about: { '@id': `${B}/#business` },
        mainEntity: {
          '@type': 'ItemList',
          '@id': `${B}/tours#itemlist`,
          itemListElement: tourDetails.map((detail, i) => {
            const tour = tours.find((t) => t.id === detail.tourId);
            return {
              '@type': 'ListItem',
              position: i + 1,
              url: `${B}/tours/${detail.slug}`,
              name: tour?.title ?? detail.h1,
            };
          }),
        },
      },
    ],
  },
  {
    path: '/destinations',
    title: 'Jordan Destinations — Petra, Wadi Rum, Dead Sea & More',
    description: 'Explore 15+ destinations across Jordan with a private guide: Petra, Wadi Rum, the Dead Sea, Jerash, Amman, Aqaba, Madaba, Mount Nebo, Dana and beyond.',
    image: '/images/wadi-rum-branded/wadi-rum-desert-panorama.jpg',
    breadcrumbName: 'Destinations',
    extraNodes: [
      {
        '@type': 'CollectionPage',
        '@id': `${B}/destinations#collection`,
        name: 'Jordan Destinations',
        url: `${B}/destinations`,
        about: { '@id': `${B}/#business` },
        mainEntity: {
          '@type': 'ItemList',
          '@id': `${B}/destinations#itemlist`,
          itemListElement: destinationDetails.map((detail, i) => {
            const dest = destinations.find((d) => d.id === detail.destinationId);
            return {
              '@type': 'ListItem',
              position: i + 1,
              url: `${B}/destinations/${detail.slug}`,
              name: dest?.name ?? detail.h1,
            };
          }),
        },
      },
    ],
  },
  {
    path: '/jordan-map',
    title: 'Jordan Map & Travel Planner — Distances, Cities and FAQs',
    description: 'Explore an interactive Jordan map, compare driving distances between Amman, Petra, Wadi Rum, Aqaba and the Dead Sea, and get answers to common Jordan travel questions.',
    image: '/images/maps/jordan-tourist-map.jpg',
    breadcrumbName: 'Jordan Map',
    extraNodes: [faqPageNode(`${B}/jordan-map`, jordanMapFaqs)],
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
    description: 'Jordan travel photos from private tours and airport arrivals: Petra, Wadi Rum, Dead Sea shores, Jerash, Amman, Aqaba, Queen Alia International Airport and more.',
    image: '/images/wadi-rum-branded/wadi-rum-desert-panorama.jpg',
    breadcrumbName: 'Gallery',
    extraNodes: [
      {
        '@type': 'CollectionPage',
        '@id': `${B}/gallery#collection`,
        name: 'Jordan Travel Photo Gallery',
        url: `${B}/gallery`,
        about: { '@id': `${B}/#business` },
        mainEntity: {
          '@type': 'ImageGallery',
          '@id': `${B}/gallery#imagegallery`,
          associatedMedia: galleryImages.map((img) => ({
            '@type': 'ImageObject',
            contentUrl: `${B}${img.src}`,
            name: img.alt,
            contentLocation: img.location,
          })),
        },
      },
    ],
  },
  {
    path: '/contact',
    title: 'Contact Best Memories — Book a Private Jordan Tour',
    description: `Contact Best Memories Tour Guides & Drivers in Amman, Jordan. WhatsApp ${BUSINESS.phoneDisplay} or email ${BUSINESS.email} for a fast, personalized tour quote.`,
    image: '/images/hero/petra-hero.jpg',
    breadcrumbName: 'Contact',
  },
  {
    path: '/booking',
    title: 'Book Your Jordan Trip — Tours & Adventures | Best Memories',
    description: 'Pick the private tours and adventures you want, send your details, and we\'ll email you back to plan the perfect Jordan itinerary together — no payment required.',
    image: '/images/wadi-rum-branded/wadi-rum-desert-panorama.jpg',
    breadcrumbName: 'Booking',
  },
  {
    path: '/custom-tour',
    title: 'Build a Custom Jordan Tour Itinerary | Best Memories',
    description: 'Design your own private Jordan itinerary — choose destinations, dates and pace, and get a personalized quote from a local guide within minutes on WhatsApp.',
    image: '/images/dead-sea-branded/dead-sea-resort-view-jordan.jpg',
    breadcrumbName: 'Custom Tour',
  },
  {
    path: '/blog',
    title: 'Jordan Travel Blog — Tips, Guides & Inspiration | Best Memories',
    description: 'Travel tips, destination guides, and insider advice for visiting Jordan. Written by local guides with 15+ years of experience.',
    image: '/images/hero/petra-hero.jpg',
    breadcrumbName: 'Blog',
    extraNodes: [
      {
        '@type': 'Blog',
        '@id': `${B}/blog#blog`,
        name: 'Jordan Travel Blog',
        url: `${B}/blog`,
        about: { '@id': `${B}/#business` },
        blogPost: blogPosts.map((post) => ({
          '@type': 'BlogPosting',
          '@id': `${B}/blog/${post.slug}#article`,
          headline: post.title,
          url: `${B}/blog/${post.slug}`,
          datePublished: post.date,
        })),
        mainEntity: {
          '@type': 'ItemList',
          '@id': `${B}/blog#itemlist`,
          itemListElement: blogPosts.map((post, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${B}/blog/${post.slug}`,
            name: post.title,
          })),
        },
      },
    ],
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
      // Tour content only exists in English, so emit only the en alternate,
      // which prerender also turns into x-default.
      hreflang: { en: `/tours/${detail.slug}` },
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
            '@id': `${B}/#business`,
          },
          aggregateRating: AGGREGATE_RATING,
        },
        faqPageNode(pageUrl, detail.faqs),
      ],
    },
  ];
});

/* ── Destination detail routes: TouristAttraction + 3-level breadcrumb, in
      every language that has a full translation (English always; see
      destination-i18n). Mirrors blogPostRoutes below. ── */
const destinationRoutes: SeoRoute[] = destinationDetails.flatMap((detail) => {
  const dest = destinations.find((d) => d.id === detail.destinationId);
  if (!dest) return [];

  // Languages with a real URL for this destination: en + all translated.
  const langs = (Object.keys(localePrefixes) as Language[]).filter(
    (lang) => lang === 'en' || hasLocalizedDestinationDetail(detail.slug, lang),
  );
  const hreflang: Partial<Record<Language, string>> = {};
  for (const lang of langs) {
    hreflang[lang] = `${localePrefixes[lang]}/destinations/${detail.slug}`;
  }

  return langs.map((lang) => {
    const localized = getLocalizedDestinationDetail(detail, lang);
    const path = `${localePrefixes[lang]}/destinations/${detail.slug}`;
    const pageUrl = `${B}${path}`;
    const tr = translations[lang] as unknown as Record<string, string>;
    return {
      path,
      title: localized.seoTitle,
      description: localized.metaDescription,
      image: dest.image,
      ...(lang !== 'en' ? { lang } : {}),
      hreflang,
      breadcrumbs: [
        {
          name: tr.nav_destinations ?? 'Destinations',
          path: `${localePrefixes[lang]}/destinations`,
        },
        { name: dest.name, path },
      ],
      extraNodes: [
        {
          '@type': 'TouristAttraction',
          '@id': `${pageUrl}#attraction`,
          name: dest.name,
          description: localized.metaDescription,
          url: pageUrl,
          image: `${B}${dest.image}`,
          containedInPlace: { '@type': 'Country', name: BUSINESS.country },
          inLanguage: lang,
        },
      ],
    } satisfies SeoRoute;
  });
});

/** Map a byline to correct JSON-LD: named guides become Person, generic bylines the business. */
function blogAuthorNode(byline?: string): object {
  const named = byline?.match(/^Written by ([^,]+?)(?:,\s*(.+))?$/);
  const name = named?.[1]?.trim();
  if (!name || /guides?$/i.test(name)) return { '@id': `${B}/#business` };
  return {
    '@type': 'Person',
    name,
    ...(named?.[2] ? { jobTitle: named[2].trim() } : {}),
    worksFor: { '@id': `${B}/#business` },
  };
}

/* ── Blog post routes: BlogPosting + 2-level breadcrumb, in every language
      that has a full body translation (English always; see blog-i18n). ── */
const blogPostRoutes: SeoRoute[] = blogPosts.flatMap((post) => {
  // Languages with a real URL for this post: en + all with translated bodies.
  const langs = (Object.keys(localePrefixes) as Language[]).filter(
    (lang) => lang === 'en' || hasLocalizedBlogBody(post.slug, lang),
  );
  const hreflang: Partial<Record<Language, string>> = {};
  for (const lang of langs) {
    hreflang[lang] = `${localePrefixes[lang]}/blog/${post.slug}`;
  }

  return langs.map((lang) => {
    const localized = getLocalizedBlogPost(post, lang);
    const path = `${localePrefixes[lang]}/blog/${post.slug}`;
    const pageUrl = `${B}${path}`;
    const tr = translations[lang] as unknown as Record<string, string>;
    return {
      path,
      title: localized.seoTitle,
      description: localized.metaDescription,
      image: post.image,
      ...(lang !== 'en' ? { lang } : {}),
      hreflang,
      breadcrumbs: [
        { name: tr.nav_blog ?? 'Blog', path: `${localePrefixes[lang]}/blog` },
        { name: localized.title, path },
      ],
      extraNodes: [
        {
          '@type': 'BlogPosting',
          '@id': `${pageUrl}#article`,
          headline: localized.title,
          description: localized.metaDescription,
          image: `${B}${post.image}`,
          datePublished: post.date,
          dateModified: post.updated ?? post.date,
          url: pageUrl,
          mainEntityOfPage: { '@id': `${pageUrl}#webpage` },
          author: blogAuthorNode(post.author),
          publisher: { '@id': `${B}/#business` },
          inLanguage: lang,
        },
        ...(localized.faqs && localized.faqs.length > 0
          ? [faqPageNode(pageUrl, localized.faqs)]
          : []),
      ],
    } satisfies SeoRoute;
  });
});

/**
 * Top-level pages that have a real, crawlable, localized URL in every
 * supported language (see `localizedBasePaths` in `src/i18n/index.ts`).
 * Tour detail pages are intentionally excluded: their long-form content
 * (itineraries) only exists in English today, so producing
 * `/xx/tours/petra-full-day` URLs for them would just serve duplicate
 * English content under a foreign-language path. Blog and destination detail
 * pages DO have fully translated bodies and localized routes (see
 * blogPostRoutes and destinationRoutes above).
 */
interface LocalizedPageDef {
  base: string;
  breadcrumbNameKey?: keyof typeof en;
  titleFor: (t: Record<string, string>, lang: Language) => string;
  descriptionFor: (t: Record<string, string>) => string;
  image: string;
}

function homeFaqsFor(lang: Language) {
  if (lang === 'ar') return homeFaqsAr;
  if (lang === 'en') return homeFaqs;
  const tr = translations[lang] as Record<string, string>;
  return Array.from({ length: 10 }, (_, i) => ({
    q: tr[`faq_${i + 1}_q`],
    a: tr[`faq_${i + 1}_a`],
  })).filter((f) => f.q && f.a);
}

const localizedPages: LocalizedPageDef[] = [
  {
    base: '',
    titleFor: (t) => `${t.hero_title_1} ${t.hero_title_2}`,
    descriptionFor: (t) => t.hero_sub,
    image: '/images/hero/petra-hero.jpg',
  },
  {
    base: '/tours',
    breadcrumbNameKey: 'nav_tours',
    titleFor: (t) => t.page_tours_title,
    descriptionFor: (t) => t.page_tours_sub,
    image: '/images/tours/petra-full-day.jpg',
  },
  {
    base: '/destinations',
    breadcrumbNameKey: 'nav_destinations',
    titleFor: (t) => t.page_destinations_title,
    descriptionFor: (t) => t.page_destinations_sub,
    image: '/images/wadi-rum-branded/wadi-rum-desert-panorama.jpg',
  },
  {
    base: '/guides',
    breadcrumbNameKey: 'nav_guides',
    titleFor: (t) => t.page_guides_title,
    descriptionFor: (t) => t.page_guides_sub,
    image: '/images/hero/petra-hero.jpg',
  },
  {
    base: '/gallery',
    breadcrumbNameKey: 'nav_gallery',
    titleFor: (t) => t.page_gallery_title,
    descriptionFor: (t) => t.page_gallery_sub,
    image: '/images/wadi-rum-branded/wadi-rum-desert-panorama.jpg',
  },
  {
    base: '/contact',
    breadcrumbNameKey: 'nav_contact',
    titleFor: (t) => t.page_contact_title,
    descriptionFor: (t) => t.page_contact_sub,
    image: '/images/hero/petra-hero.jpg',
  },
  {
    base: '/custom-tour',
    breadcrumbNameKey: 'nav_custom',
    titleFor: (t) => t.page_custom_title,
    descriptionFor: (t) => t.page_custom_sub,
    image: '/images/dead-sea-branded/dead-sea-resort-view-jordan.jpg',
  },
  {
    base: '/booking',
    breadcrumbNameKey: 'nav_book_now',
    titleFor: (t) => t.page_booking_title,
    descriptionFor: (t) => t.page_booking_sub,
    image: '/images/wadi-rum-branded/wadi-rum-desert-panorama.jpg',
  },
  {
    base: '/blog',
    breadcrumbNameKey: 'nav_blog',
    titleFor: (t) => t.page_blog_title,
    descriptionFor: (t) => t.page_blog_sub,
    image: '/images/hero/petra-hero.jpg',
  },
  {
    base: '/faq',
    breadcrumbNameKey: 'nav_faq',
    titleFor: (t) => t.faq_seo_title,
    descriptionFor: (t) => t.faq_seo_desc,
    image: '/images/hero/petra-hero.jpg',
  },
  {
    base: '/entry-fees',
    breadcrumbNameKey: 'nav_entry_fees',
    titleFor: (t) => t.ef_seo_title,
    descriptionFor: (t) => t.ef_seo_desc,
    image: '/images/hero/petra-hero.jpg',
  },
];

/** Hand-tuned Arabic homepage title carries over unchanged from the previous copy. */
const homeOverrides: Partial<Record<Language, { title: string; description: string }>> = {
  ar: {
    title: 'جولات خاصة في الأردن مع مرشدين وسائقين محليين | بيست ميموريز',
    description: 'جولات خاصة في الأردن مع مرشدين سياحيين مرخصين. بتراء، وادي رم، البحر الميت، جرش والمزيد. احجز عبر واتساب في دقائق.',
  },
};

const localizedPageOverrides: Partial<
  Record<Language, Partial<Record<string, { title: string; description: string }>>>
> = {
  fr: {
    '/tours': {
      title: 'Circuits privés Jordanie — Pétra & Wadi Rum | Best Memories',
      description:
        'Circuits privés en Jordanie avec chauffeur : Pétra, Wadi Rum, mer Morte et Jerash. Prix clairs, itinéraires flexibles et voyage sur mesure.',
    },
  },
};
function buildHreflang(base: string): Partial<Record<Language, string>> {
  const map: Partial<Record<Language, string>> = {};
  for (const lang of Object.keys(localePrefixes) as Language[]) {
    const prefix = localePrefixes[lang];
    map[lang] = prefix ? `${prefix}${base}` : base || '/';
  }
  return map;
}

const faqRoute: SeoRoute = {
  path: '/faq',
  title: 'Jordan Travel FAQ — Amman, Petra, Jerash, Aqaba & Dead Sea',
  description:
    'Answers to the questions travelers ask most about Jordan: safety, best time to visit, entrance fees, how many days you need, and how to get to Petra, Jerash, Aqaba and the Dead Sea.',
  image: '/images/hero/petra-hero.jpg',
  breadcrumbName: 'FAQ',
  extraNodes: [faqPageNode(`${B}/faq`, allFaqs)],
};

const entryFeesRoute: SeoRoute = {
  path: '/entry-fees',
  title: 'Petra Ticket Price & Admission Fee | Jordan Pass Price Guide',
  description:
    'Check the Petra ticket price and admission fee, compare the current Jordan Pass price, and review guide costs, opening hours and visitor tips.',
  image: '/images/hero/petra-hero.jpg',
  breadcrumbName: 'Petra Entrance Fee',
  extraNodes: [
    faqPageNode(`${B}/entry-fees`, [
      {
        q: 'How much is the Petra entrance fee?',
        a: 'The current standalone price in our fee table is 50 JD per person without a Jordan Pass. Confirm the official rate for your visit date because fees can change.',
      },
      {
        q: 'Does the Jordan Pass include Petra?',
        a: 'Eligible Jordan Pass packages can include Petra, but package terms and visit entitlements differ. Verify your exact package and current conditions on the official Jordan Pass website.',
      },
      {
        q: 'Is a Petra guide included in the ticket?',
        a: 'No. Our table lists an optional Petra site guide separately at 50 JD. Confirm the current fee, route, duration, language, and group arrangements before hiring.',
      },
      {
        q: 'What time does Petra open?',
        a: 'Hours vary with season and operating conditions. Check official visitor information shortly before arrival rather than relying on a fixed year-round schedule.',
      },
    ]),
  ],
};

/** English + Arabic entries for the shared top-level pages (kept for continuity). */
const englishAndArabicRoutes: SeoRoute[] = localizedPages.flatMap((page) => {
  const routes: SeoRoute[] = [];
  const hreflang = buildHreflang(page.base);

  // English (root) entry augments the matching staticRoutes entry with hreflang.
  const enRoute =
    staticRoutes.find((r) => r.path === (page.base || '/')) ??
    (page.base === '/faq' ? faqRoute : page.base === '/entry-fees' ? entryFeesRoute : undefined);
  if (enRoute) {
    enRoute.hreflang = hreflang;
    if (page.base === '') {
      enRoute.extraNodes = [faqPageNode(`${B}/`, homeFaqs)];
    }
  }

  const arTr = translations.ar as unknown as Record<string, string>;
  const arPath = `${localePrefixes.ar}${page.base}`;
  const override = page.base === '' ? homeOverrides.ar : undefined;
  routes.push({
    path: arPath,
    title: override?.title ?? `${page.titleFor(arTr, 'ar')} | بيست ميموريز`,
    description: override?.description ?? page.descriptionFor(arTr),
    image: page.image,
    lang: 'ar',
    breadcrumbName: page.breadcrumbNameKey ? arTr[page.breadcrumbNameKey] : undefined,
    hreflang,
    extraNodes:
      page.base === ''
        ? [faqPageNode(`${B}${arPath}`, homeFaqsAr)]
        : page.base === '/faq'
          ? [faqPageNode(`${B}${arPath}`, getAllFaqs('ar'))]
          : undefined,
  });

  return routes;
});

/* ── French / Spanish / Chinese / Italian / Portuguese routes ── */
const otherLocaleRoutes: SeoRoute[] = localizedPages.flatMap((page) => {
  const hreflang = buildHreflang(page.base);
  return (['fr', 'es', 'zh', 'it', 'pt'] as Language[]).map((lang) => {
    const tr = translations[lang] as unknown as Record<string, string>;
    const prefix = localePrefixes[lang];
    const path = `${prefix}${page.base}`;
    const pageUrl = `${B}${path}`;
    const override = localizedPageOverrides[lang]?.[page.base];
    return {
      path,
      title: override?.title ?? `${page.titleFor(tr, lang)} | Best Memories`,
      description: override?.description ?? page.descriptionFor(tr),
      image: page.image,
      lang,
      breadcrumbName: page.breadcrumbNameKey ? tr[page.breadcrumbNameKey] : undefined,
      hreflang,
      extraNodes:
        page.base === ''
          ? [faqPageNode(pageUrl, homeFaqsFor(lang))]
          : page.base === '/faq'
            ? [faqPageNode(pageUrl, getAllFaqs(lang))]
            : undefined,
    } satisfies SeoRoute;
  });
});

const culinaryRoute: SeoRoute = {
  path: '/culinary-experiences',
  title: 'Culinary & Foodie Experiences in Jordan — Mansaf, Zarb & More',
  description:
    'Taste Jordan with a local guide: mansaf feasts in Amman, Bedouin zarb dinners in Wadi Rum, knafeh in downtown souks, Red Sea seafood in Aqaba and cooking classes. Book by WhatsApp.',
  image: '/images/culinary/mezze.png',
  breadcrumbName: 'Culinary Experiences',
};

const adventuresHubHreflang: Partial<Record<Language, string>> = {};
for (const _lang of Object.keys(localePrefixes) as Language[]) {
  adventuresHubHreflang[_lang] = `${localePrefixes[_lang]}/adventures`;
}

const adventureDetailRoutes: SeoRoute[] = adventures.flatMap((adv) => {
  const cat = adventureCategories.find((c) => c.id === adv.category)!;

  // Build hreflang map for this adventure (all langs)
  const hreflang: Partial<Record<Language, string>> = {};
  for (const lang of Object.keys(localePrefixes) as Language[]) {
    hreflang[lang] = `${localePrefixes[lang]}/adventures/${adv.slug}`;
  }

  return (Object.keys(localePrefixes) as Language[]).map((lang) => {
    const prefix = localePrefixes[lang];
    const locAdv = getLocalizedAdventure(adv, lang);
    const path = `${prefix}/adventures/${adv.slug}`;
    return {
      path,
      title:
        adv.slug === 'rock-climbing-jordan' && lang === 'en'
          ? 'Rock Climbing in Wadi Rum, Jordan: Routes & Safety | Best Memories'
          : `${locAdv.title} in Jordan — ${adv.location} | Best Memories`,
      description: `${locAdv.shortDescription} Best time: ${adv.bestTime}. ${adv.experienceLevel}.`,
      image: adv.image,
      breadcrumbName: locAdv.title,
      breadcrumbs: [
        { name: 'Adventures', path: `${prefix}/adventures` },
        { name: cat.label, path: `${prefix}/adventures` },
        { name: locAdv.title, path },
      ],
      hreflang,
      ...(lang !== 'en' ? { lang } : {}),
    } satisfies SeoRoute;
  });
});

const legalRoutes: SeoRoute[] = legalPages.map((page) => ({
  path: `/${page.slug}`,
  title: page.seoTitle,
  description: page.metaDescription,
  image: '/images/hero/petra-hero.jpg',
  breadcrumbName: page.h1,
}));

const adventuresHubRoutes: SeoRoute[] = (Object.keys(localePrefixes) as Language[]).map((lang) => {
  const prefix = localePrefixes[lang];
  const path = `${prefix}/adventures`;
  const tr = translations[lang] as unknown as Record<string, string>;
  const localizedCopy: Record<Language, { title: string; description: string }> = {
    en: {
      title: 'Adventures in Jordan — Diving, Hiking, Canyoning & More | Best Memories',
      description: 'Discover Jordan adventures, from Red Sea scuba diving and Wadi Rum hot-air balloons to canyoning in Wadi Mujib, hiking, climbing and camel trekking. Check seasonal conditions before booking.',
    },
    ar: {
      title: 'مغامرات الأردن — الغوص والمشي والتسلق والمزيد | بيست ميموريز',
      description: 'اكتشف مغامرات الأردن، من الغوص في البحر الأحمر والمناطيد فوق وادي رم إلى التجديف في وادي الموجب والمشي والتسلق وركوب الجمال. تحقق من الظروف الموسمية قبل الحجز.',
    },
    fr: {
      title: 'Aventures en Jordanie — Plongée, randonnée et canyoning | Best Memories',
      description: 'Découvrez les aventures en Jordanie : plongée en mer Rouge, montgolfière à Wadi Rum, canyoning à Wadi Mujib, randonnée, escalade et balades à dos de chameau. Vérifiez les conditions saisonnières avant de réserver.',
    },
    es: {
      title: 'Aventuras en Jordania — Buceo, senderismo y más | Best Memories',
      description: 'Descubre aventuras en Jordania: buceo en el mar Rojo, globos en Wadi Rum, barranquismo en Wadi Mujib, senderismo, escalada y paseos en camello. Consulta las condiciones de temporada antes de reservar.',
    },
    zh: {
      title: '约旦探险体验 — 潜水、徒步、峡谷探险等 | Best Memories',
      description: '探索约旦精彩活动：红海潜水、瓦迪拉姆热气球、瓦迪穆吉布峡谷探险、徒步、攀岩和骑骆驼。预订前请确认季节和天气条件。',
    },
    it: {
      title: 'Avventure in Giordania — Immersioni, trekking e altro | Best Memories',
      description: 'Scopri le avventure in Giordania: immersioni nel Mar Rosso, mongolfiere a Wadi Rum, canyoning a Wadi Mujib, trekking, arrampicata e gite in cammello. Verifica le condizioni stagionali prima di prenotare.',
    },
    pt: {
      title: 'Aventuras na Jordânia — Mergulho, caminhadas e mais | Best Memories',
      description: 'Descubra aventuras na Jordânia: mergulho no Mar Vermelho, balões em Wadi Rum, canyoning em Wadi Mujib, caminhadas, escalada e passeios de camelo. Verifique as condições sazonais antes de reservar.',
    },
  };
  return {
    path,
    ...localizedCopy[lang],
    image: '/images/wadi-rum-branded/wadi-rum-desert-panorama.jpg',
    breadcrumbName: tr.nav_adventures ?? 'Adventures',
    breadcrumbs: [{ name: tr.nav_adventures ?? 'Adventures', path }],
    hreflang: adventuresHubHreflang,
    ...(lang !== 'en' ? { lang } : {}),
  } satisfies SeoRoute;
});

const hostedPaymentSeoRoutes: SeoRoute[] = (Object.keys(localePrefixes) as Language[])
  .flatMap((lang) => {
    const prefix = localePrefixes[lang];
    return [
      {
        path: `${prefix}/pay`,
        title: 'Pay Deposit | Best Memories Jordan Tours',
        description: 'Securely pay a deposit or trip balance through Best Memories hosted checkout.',
        image: '/images/hero/petra-hero.jpg',
        noindex: true,
        lang,
      },
      {
        path: `${prefix}/pay/result`,
        title: 'Payment Result | Best Memories Jordan Tours',
        description: 'Payment confirmation for Best Memories Jordan Tours.',
        image: '/images/hero/petra-hero.jpg',
        noindex: true,
        lang,
      },
    ];
  });

export const seoRoutes: SeoRoute[] = [
  ...staticRoutes,
  ...adventuresHubRoutes,
  ...adventureDetailRoutes,
  culinaryRoute,
  faqRoute,
  entryFeesRoute,
  ...legalRoutes,
  ...tourRoutes,
  ...destinationRoutes,
  ...blogPostRoutes,
  ...englishAndArabicRoutes,
  ...otherLocaleRoutes,
  ...hostedPaymentSeoRoutes,
];

// Every existing English SEO route must have a build-time URL in all locales.
// Prefer a fully localized route already defined above; for any missing locale
// preserve the same page slug and render its language-aware site shell.
const routeByPath = new Map(seoRoutes.map((route) => [route.path, route]));
const englishRoutes = seoRoutes.filter((route) => !route.lang || route.lang === 'en');
for (const baseRoute of englishRoutes) {
  const localizedPaths: Partial<Record<Language, string>> = {
    ...baseRoute.hreflang,
    en: baseRoute.path,
  };
  for (const lang of Object.keys(localePrefixes) as Language[]) {
    localizedPaths[lang] ??= `${localePrefixes[lang]}${baseRoute.path === '/' ? '' : baseRoute.path}`;
  }
  const hreflang = localizedPaths as Record<Language, string>;
  for (const lang of Object.keys(localePrefixes) as Language[]) {
    const path = hreflang[lang];
    const existing = routeByPath.get(path);
    if (existing) {
      existing.hreflang = hreflang;
      continue;
    }
    const localizedRoute: SeoRoute = {
      ...baseRoute,
      path,
      lang,
      hreflang,
    };
    seoRoutes.push(localizedRoute);
    routeByPath.set(path, localizedRoute);
  }
  baseRoute.hreflang = hreflang;
}

export const notFoundRoute: SeoRoute = {
  path: '/404',
  title: 'Page Not Found | Best Memories',
  description: 'The page you are looking for does not exist. Explore private Jordan tours from Best Memories instead.',
  image: '/images/hero/petra-hero.jpg',
  noindex: true,
  breadcrumbName: 'Not Found',
};
