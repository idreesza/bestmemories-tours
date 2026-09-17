export interface Tour {
  id: string;
  title: string;
  titleAr: string;
  titleFr: string;
  titleEs: string;
  description: string;
  duration: string;
  durationHours: number;
  /** Price for the 1st guest (USD). 2nd/3rd/4th guests get 20/30/40% off per person. */
  price: number;
  /** When true, 3rd/4th guest pricing is quoted via WhatsApp instead of the standard discounts. */
  groupPricingOnRequest?: boolean;
  category: string[];
  image: string;
  /** Locations visited, shown under the tour name. */
  stops?: string[];
  highlights: string[];
  includes: string[];
  /** Optional add-ons with prices. */
  optionals?: string[];
  whatsappMessage: string;
  popular?: boolean;
}

type TourTitleLanguage = 'en' | 'ar' | 'fr' | 'es' | 'zh' | 'it' | 'pt';

/** Returns a translated tour name where the catalog has one, otherwise English. */
export function getLocalizedTourTitle(tour: Tour, lang: TourTitleLanguage): string {
  if (lang === 'ar') return tour.titleAr;
  if (lang === 'fr') return tour.titleFr;
  if (lang === 'es') return tour.titleEs;
  return tour.title;
}

export const tours: Tour[] = [
  // ── DEAD SEA ──────────────────────────────────────────────
  {
    id: 'dead-sea-baptism',
    title: 'Dead Sea + Baptism Site',
    titleAr: 'البحر الميت وموقع المعمودية',
    titleFr: 'Mer Morte et Site du Baptême',
    titleEs: 'Mar Muerto y Sitio del Bautismo',
    description: 'Float effortlessly in the mineral-rich Dead Sea with private beach access and lunch included, then visit the Baptism Site of Jesus at Bethany Beyond the Jordan.',
    duration: '1 Day',
    durationHours: 8,
    price: 135,
    category: ['dead-sea'],
    image: '/images/bethany-beyond-jordan-branded/bethany-beyond-the-jordan-baptism-site-aerial.jpg',
    highlights: ['Float in the Dead Sea', 'Private beach access', 'Baptism Site of Jesus', 'Natural mud bath'],
    includes: ['Lunch', 'Private Beach', 'Private car with professional driver'],
    whatsappMessage: "Hi! I'm interested in the Dead Sea + Baptism Site tour",
    popular: true,
  },
  {
    id: 'dead-sea-pink-pools',
    title: 'Dead Sea + Pink Pools + Salt Beach',
    titleAr: 'البحر الميت والبرك الوردية وشاطئ الملح',
    titleFr: 'Mer Morte, Piscines Roses et Plage de Sel',
    titleEs: 'Mar Muerto, Piscinas Rosas y Playa de Sal',
    description: "Discover the Dead Sea's most photogenic corners — the surreal Pink Pools and crystal Salt Beach — with lunch and private beach access included.",
    duration: '1 Day',
    durationHours: 8,
    price: 160,
    category: ['dead-sea'],
    image: '/images/dead-sea-branded/dead-sea-pink-pool-salt-formation-jordan.jpg',
    highlights: ['Pink Pools', 'Salt Beach crystals', 'Private beach access', 'Dead Sea float'],
    includes: ['Lunch', 'Private Beach', 'Private car with professional driver'],
    whatsappMessage: "Hi! I'm interested in the Dead Sea + Pink Pools + Salt Beach tour",
  },
  {
    id: 'dead-sea-main-hot-springs',
    title: "Dead Sea + Ma'in Hot Springs",
    titleAr: 'البحر الميت وحمامات ماعين',
    titleFr: 'Mer Morte et Sources Chaudes de Maïn',
    titleEs: 'Mar Muerto y Aguas Termales de Main',
    description: "Combine a Dead Sea float with the thermal waterfalls of Ma'in Hot Springs, tucked in a dramatic canyon 264 meters below sea level.",
    duration: '1 Day',
    durationHours: 8,
    price: 110,
    category: ['dead-sea'],
    image: '/images/main-hot-springs-branded/main-hot-springs-waterfall-pool-overlook.jpg',
    highlights: ["Ma'in thermal waterfalls", 'Dead Sea float', 'Canyon scenery'],
    includes: ['Private car with professional driver'],
    optionals: ["Ma'in Hot Springs entry: $22 per person", 'Dead Sea Private Beach with Lunch: $45 per person'],
    whatsappMessage: "Hi! I'm interested in the Dead Sea + Ma'in Hot Springs tour",
  },

  // ── MADABA & RELIGIOUS SITES ──────────────────────────────
  {
    id: 'madaba-nebo',
    title: 'Madaba Churches + Mount Nebo + The Seven Sleepers',
    titleAr: 'كنائس مادبا وجبل نيبو وأهل الكهف',
    titleFr: 'Églises de Madaba, Mont Nébo et Sept Dormants',
    titleEs: 'Iglesias de Madaba, Monte Nebo y los Siete Durmientes',
    description: 'See the famous 6th-century mosaic map of the Holy Land at Madaba, stand where Moses viewed the Promised Land at Mount Nebo, and visit the Cave of the Seven Sleepers.',
    duration: '1 Day',
    durationHours: 7,
    price: 100,
    category: ['madaba'],
    image: '/images/madaba-branded/madaba-st-george-church-interior.jpg',
    stops: ['Madaba Churches', 'Mount Nebo', 'The Seven Sleepers'],
    highlights: ['Madaba Mosaic Map', 'Mount Nebo memorial', 'Cave of the Seven Sleepers'],
    includes: ['Private car with professional driver'],
    whatsappMessage: "Hi! I'm interested in the Madaba, Mount Nebo & Seven Sleepers tour",
  },
  {
    id: 'madaba-nebo-baptism',
    title: 'Madaba Churches + Mount Nebo + Baptism Site',
    titleAr: 'كنائس مادبا وجبل نيبو وموقع المعمودية',
    titleFr: 'Églises de Madaba, Mont Nébo et Site du Baptême',
    titleEs: 'Iglesias de Madaba, Monte Nebo y Sitio del Bautismo',
    description: "A full day through Jordan's biblical heartland — Madaba's mosaic churches, the Mount Nebo panorama, and the Baptism Site of Jesus on the Jordan River.",
    duration: '1 Day',
    durationHours: 8,
    price: 100,
    category: ['madaba'],
    image: '/images/mount-nebo-branded/mount-nebo-memorial-church-exterior.jpg',
    stops: ['Madaba Churches', 'Mount Nebo', 'Baptism Site'],
    highlights: ['Madaba Mosaic Map', 'Promised Land views', 'Baptism Site of Jesus'],
    includes: ['Private car with professional driver'],
    whatsappMessage: "Hi! I'm interested in the Madaba, Mount Nebo & Baptism Site tour",
  },
  {
    id: 'madaba-dead-sea-baptism',
    title: 'Madaba Churches + Dead Sea + Baptism Site',
    titleAr: 'كنائس مادبا والبحر الميت وموقع المعمودية',
    titleFr: 'Églises de Madaba, Mer Morte et Site du Baptême',
    titleEs: 'Iglesias de Madaba, Mar Muerto y Sitio del Bautismo',
    description: "Madaba's Byzantine churches, a float in the Dead Sea with lunch and private beach, and the Baptism Site — history, faith and relaxation in one day.",
    duration: '1 Day',
    durationHours: 9,
    price: 150,
    category: ['madaba', 'dead-sea'],
    image: '/images/madaba-branded/madaba-st-george-church-mosaic-map.jpg',
    stops: ['Madaba Churches', 'Dead Sea', 'Baptism Site'],
    highlights: ['Madaba Mosaic Map', 'Dead Sea private beach', 'Baptism Site of Jesus'],
    includes: ['Lunch', 'Private Beach', 'Private car with professional driver'],
    whatsappMessage: "Hi! I'm interested in the Madaba, Dead Sea & Baptism Site tour",
  },

  // ── JERASH & NORTH ────────────────────────────────────────
  {
    id: 'jerash-half-day',
    title: 'Jerash',
    titleAr: 'جرش',
    titleFr: 'Jerash',
    titleEs: 'Jerash',
    description: 'Discover the best-preserved Roman city outside Italy — colonnaded streets, grand theaters and the Oval Plaza — on an easy half-day trip from Amman.',
    duration: 'Half Day',
    durationHours: 4,
    price: 80,
    category: ['jerash'],
    image: '/images/jerash-branded/jerash-south-theatre.jpg',
    highlights: ['Oval Plaza', 'Hadrian’s Arch', 'Roman theaters'],
    includes: ['Private car with professional driver'],
    whatsappMessage: "Hi! I'm interested in the Jerash Half Day tour",
  },
  {
    id: 'jerash-ajloun',
    title: 'Jerash + Ajloun Castle',
    titleAr: 'جرش وقلعة عجلون',
    titleFr: 'Jerash et Château d’Ajloun',
    titleEs: 'Jerash y Castillo de Ajloun',
    description: 'Pair the Roman splendor of Jerash with the 12th-century hilltop fortress of Ajloun, built by Saladin’s generals above the green northern hills.',
    duration: '1 Day',
    durationHours: 7,
    price: 110,
    category: ['jerash'],
    image: '/images/ajloun-branded/ajloun-castle-walls.jpg',
    stops: ['Jerash', 'Ajloun Castle'],
    highlights: ['Roman ruins of Jerash', 'Ajloun Castle', 'Jordan Valley views'],
    includes: ['Private car with professional driver'],
    whatsappMessage: "Hi! I'm interested in the Jerash + Ajloun Castle tour",
  },
  {
    id: 'jerash-ajloun-umm-qais',
    title: 'Jerash + Ajloun + Umm Qais',
    titleAr: 'جرش وعجلون وأم قيس',
    titleFr: 'Jerash, Ajloun et Umm Qais',
    titleEs: 'Jerash, Ajloun y Umm Qais',
    description: 'The grand tour of northern Jordan — Roman Jerash, Ajloun Castle, and the basalt ruins of Umm Qais overlooking the Sea of Galilee and Golan Heights.',
    duration: '1 Day',
    durationHours: 9,
    price: 150,
    category: ['jerash'],
    image: '/images/destinations/umm-qais/umm-qais-basalt-theater-jordan-1.jpg',
    stops: ['Jerash', 'Ajloun Castle', 'Umm Qais'],
    highlights: ['Roman Jerash', 'Ajloun Castle', 'Umm Qais & Sea of Galilee views'],
    includes: ['Private car with professional driver'],
    whatsappMessage: "Hi! I'm interested in the Jerash, Ajloun & Umm Qais tour",
  },

  // ── AMMAN CITY ────────────────────────────────────────────
  {
    id: 'amman-half-day',
    title: 'Amman City Tour — Half Day',
    titleAr: 'جولة عمّان — نصف يوم',
    titleFr: 'Visite d’Amman — Demi-Journée',
    titleEs: 'Tour de Amman — Medio Día',
    description: "A compact introduction to Jordan's capital — the King Abdullah (Blue) Mosque, the ancient Citadel, and the 6,000-seat Roman Theater downtown.",
    duration: 'Half Day',
    durationHours: 4,
    price: 30,
    category: ['amman'],
    image: '/images/amman-branded/amman-citadel-dome-skyline.jpg',
    stops: ['Blue Mosque', 'Amman Citadel', 'Roman Theater'],
    highlights: ['Blue Mosque', 'Amman Citadel', 'Roman Theater'],
    includes: ['Private car with professional driver'],
    whatsappMessage: "Hi! I'm interested in the Amman City Half Day tour",
  },
  {
    id: 'amman-full-day',
    title: 'Amman City Tour — Full Day',
    titleAr: 'جولة عمّان — يوم كامل',
    titleFr: 'Visite d’Amman — Journée Complète',
    titleEs: 'Tour de Amman — Día Completo',
    description: 'Amman in depth: the Blue Mosque, Citadel, Roman Theater, Rainbow Street and Downtown, plus your choice of the Royal Cars, Tank or Jordan Museum.',
    duration: '1 Day',
    durationHours: 8,
    price: 70,
    groupPricingOnRequest: true,
    category: ['amman'],
    image: '/images/amman-branded/amman-downtown-skyline.jpg',
    stops: ['Blue Mosque', 'Amman Citadel', 'Roman Theater', 'Rainbow Street', 'Downtown', 'Royal Cars / Tank / Jordan Museum (choose one)'],
    highlights: ['Citadel & Roman Theater', 'Rainbow Street & Downtown', 'Museum of your choice'],
    includes: ['Private car with professional driver'],
    optionals: ['Any extra museum: 10 JD per person'],
    whatsappMessage: "Hi! I'm interested in the Amman City Full Day tour",
  },
  {
    id: 'jerash-amman',
    title: 'Amman City Tour + Jerash',
    titleAr: 'جولة عمّان وجرش',
    titleFr: 'Visite d’Amman + Jerash',
    titleEs: 'Tour de Amman + Jerash',
    description: 'Two millennia in one day — Amman’s Blue Mosque, Citadel and Roman Theater in the morning, then the sprawling Roman city of Jerash in the afternoon.',
    duration: '1 Day',
    durationHours: 8,
    price: 100,
    groupPricingOnRequest: true,
    category: ['amman', 'jerash'],
    image: '/images/jerash-branded/jerash-colonnaded-street.jpg',
    stops: ['Blue Mosque', 'Amman Citadel', 'Roman Theater', 'Jerash'],
    highlights: ['Amman Citadel', 'Roman Theater', 'Roman ruins of Jerash'],
    includes: ['Private car with professional driver'],
    whatsappMessage: "Hi! I'm interested in the Amman City + Jerash tour",
    popular: true,
  },
  {
    id: 'amman-dead-sea',
    title: 'Amman City Tour + Dead Sea',
    titleAr: 'جولة عمّان والبحر الميت',
    titleFr: 'Visite d’Amman + Mer Morte',
    titleEs: 'Tour de Amman + Mar Muerto',
    description: 'Morning among Amman’s landmarks — Blue Mosque, Citadel, Roman Theater — then an afternoon floating at the lowest point on Earth.',
    duration: '1 Day',
    durationHours: 9,
    price: 100,
    groupPricingOnRequest: true,
    category: ['amman', 'dead-sea'],
    image: '/images/dead-sea-branded/dead-sea-salt-pillars-sunset-jordan.jpg',
    stops: ['Blue Mosque', 'Amman Citadel', 'Roman Theater', 'Dead Sea'],
    highlights: ['Amman Citadel', 'Roman Theater', 'Dead Sea float'],
    includes: ['Private car with professional driver'],
    optionals: ['Dead Sea Private Beach with Lunch: $45 per person'],
    whatsappMessage: "Hi! I'm interested in the Amman City + Dead Sea tour",
  },
  {
    id: 'amman-madaba',
    title: 'Amman City Tour + Madaba',
    titleAr: 'جولة عمّان ومادبا',
    titleFr: 'Visite d’Amman + Madaba',
    titleEs: 'Tour de Amman + Madaba',
    description: 'Madaba’s mosaic churches and the Mount Nebo panorama combined with Amman’s Blue Mosque, Citadel and Roman Theater.',
    duration: '1 Day',
    durationHours: 9,
    price: 100,
    groupPricingOnRequest: true,
    category: ['amman', 'madaba'],
    image: '/images/madaba-branded/madaba-roman-mosaic-detail.jpg',
    stops: ['Madaba Churches', 'Mount Nebo', 'Blue Mosque', 'Amman Citadel', 'Roman Theater'],
    highlights: ['Madaba Mosaic Map', 'Mount Nebo', 'Amman Citadel'],
    includes: ['Private car with professional driver'],
    whatsappMessage: "Hi! I'm interested in the Amman City + Madaba tour",
  },

  // ── PETRA & WADI RUM ──────────────────────────────────────
  {
    id: 'petra-wadi-rum-2day',
    title: 'Petra + Wadi Rum + Dead Sea (2 Days)',
    titleAr: 'البتراء ووادي رم والبحر الميت (يومان)',
    titleFr: 'Pétra + Wadi Rum + Mer Morte (2 Jours)',
    titleEs: 'Petra + Wadi Rum + Mar Muerto (2 Días)',
    description: "Jordan's icons in one unforgettable journey — a full day in Petra, a night under the stars in a Wadi Rum camp, and a Dead Sea float on the way back.",
    duration: '2 Days',
    durationHours: 48,
    price: 300,
    groupPricingOnRequest: true,
    category: ['petra'],
    image: '/images/petra-by-night-branded/petra-by-night-treasury-al-khazneh-candlelight.jpg',
    stops: ['Petra', 'Wadi Rum (overnight)', 'Dead Sea'],
    highlights: ['Full day at Petra', 'Overnight in Wadi Rum camp', 'Dead Sea float'],
    includes: ['Private car with professional driver', '1 Night Regular Tent', 'Jeep Tour Included'],
    optionals: [
      'Dead Sea Private Beach with Lunch: $45 per person',
      'Bubble Tent upgrade: $95 per person',
    ],
    whatsappMessage: "Hi! I'm interested in the Petra + Wadi Rum + Dead Sea 2-Day tour",
    popular: true,
  },
  {
    id: 'petra-wadi-rum-aqaba-2day',
    title: 'Petra + Wadi Rum + Dead Sea + Aqaba (2 Days)',
    titleAr: 'البتراء ووادي رم والبحر الميت والعقبة (يومان)',
    titleFr: 'Pétra + Wadi Rum + Mer Morte + Aqaba (2 Jours)',
    titleEs: 'Petra + Wadi Rum + Mar Muerto + Aqaba (2 Días)',
    description: 'The southern grand slam — Petra, a Wadi Rum overnight, the Red Sea city of Aqaba, and a Dead Sea float, all with your private driver.',
    duration: '2 Days',
    durationHours: 48,
    price: 350,
    groupPricingOnRequest: true,
    category: ['petra'],
    image: '/images/petra-by-night-branded/petra-by-night-treasury-candlelit-audience.jpg',
    stops: ['Petra', 'Wadi Rum (overnight)', 'Aqaba', 'Dead Sea'],
    highlights: ['Full day at Petra', 'Wadi Rum camp night', 'Aqaba & the Red Sea', 'Dead Sea float'],
    includes: ['Private car with professional driver', '1 Night Regular Tent'],
    optionals: [
      'Dead Sea Private Beach with Lunch: $45 per person',
      'Jeep Tour in Wadi Rum: $30 per person',
      'Bubble Tent upgrade: $95 per person',
    ],
    whatsappMessage: "Hi! I'm interested in the Petra + Wadi Rum + Dead Sea + Aqaba 2-Day tour",
  },

  // ── MULTI-DAY ─────────────────────────────────────────────
  {
    id: 'kings-road-3day',
    title: 'Kings Road — Madaba + Kerak + Al-Shobak + Petra + Wadi Rum + Dead Sea (3 Days)',
    titleAr: 'طريق الملوك — مادبا والكرك والشوبك والبتراء ووادي رم والبحر الميت (3 أيام)',
    titleFr: 'Route des Rois — Madaba, Kerak, Shobak, Pétra, Wadi Rum, Mer Morte (3 Jours)',
    titleEs: 'Camino de los Reyes — Madaba, Kerak, Shobak, Petra, Wadi Rum, Mar Muerto (3 Días)',
    description: 'Travel the ancient Kings Road south through Madaba, the Crusader castles of Kerak and Al-Shobak, into Petra, Wadi Rum and back via the Dead Sea.',
    duration: '3 Days',
    durationHours: 72,
    price: 500,
    groupPricingOnRequest: true,
    category: ['multi-day', 'petra'],
    image: '/images/al-karak-branded/al-karak-crusader-castle-tower-jordan.jpg',
    stops: ['Madaba', 'Kerak', 'Al-Shobak', 'Petra (overnight)', 'Wadi Rum (overnight)', 'Dead Sea'],
    highlights: ['Kerak & Al-Shobak castles', 'Full day at Petra', 'Wadi Rum overnight', 'Dead Sea float'],
    includes: ['Private car with professional driver'],
    optionals: [
      'Dead Sea Private Beach with Lunch: $45 per person',
      'Jeep Tour in Wadi Rum: $30 per person',
      'Bubble Tent upgrade: $95 per person',
      'Regular Tent: $45 per person',
    ],
    whatsappMessage: "Hi! I'm interested in the Kings Road 3-Day tour",
  },
  {
    id: 'classical-jordan-3day',
    title: 'Best of Jordan — Jerash + Petra + Wadi Rum + Dead Sea (3 Days)',
    titleAr: 'أفضل الأردن — جرش والبتراء ووادي رم والبحر الميت (3 أيام)',
    titleFr: 'Meilleur de Jordanie — Jerash, Pétra, Wadi Rum, Mer Morte (3 Jours)',
    titleEs: 'Lo Mejor de Jordania — Jerash, Petra, Wadi Rum, Mar Muerto (3 Días)',
    description: "Jordan's four pillars in three days — Roman Jerash, the Rose-Red City of Petra, a Wadi Rum desert night, and a Dead Sea float to finish.",
    duration: '3 Days',
    durationHours: 72,
    price: 550,
    groupPricingOnRequest: true,
    category: ['multi-day', 'petra', 'jerash'],
    image: '/images/tours/classical-jordan.jpg',
    stops: ['Jerash', 'Petra (overnight)', 'Wadi Rum (overnight)', 'Dead Sea'],
    highlights: ['Roman Jerash', 'Full day at Petra', 'Wadi Rum overnight', 'Dead Sea float'],
    includes: ['Private car with professional driver'],
    optionals: [
      'Dead Sea Private Beach with Lunch: $45 per person',
      'Jeep Tour in Wadi Rum: $30 per person',
      'Bubble Tent upgrade: $95 per person',
      'Regular Tent: $45 per person',
    ],
    whatsappMessage: "Hi! I'm interested in the Best of Jordan 3-Day tour",
    popular: true,
  },
  {
    id: 'complete-jordan-4day',
    title: 'Complete Jordan Experience (4 Days)',
    titleAr: 'تجربة الأردن الكاملة (4 أيام)',
    titleFr: 'Expérience Complète de Jordanie (4 Jours)',
    titleEs: 'Experiencia Completa de Jordania (4 Días)',
    description: 'Everything in one itinerary — Amman, Jerash and Ajloun; Madaba, Kerak, Al-Shobak and Petra; then Wadi Rum, the Dead Sea and Aqaba.',
    duration: '4 Days',
    durationHours: 96,
    price: 600,
    groupPricingOnRequest: true,
    category: ['multi-day', 'petra', 'amman'],
    image: '/images/petra-by-night-branded/petra-by-night-treasury-sandstone-canyon.jpg',
    stops: [
      'Day 1: Blue Mosque · Citadel · Roman Theater · Jerash · Ajloun',
      'Day 2: Madaba · Kerak · Al-Shobak · Petra',
      'Day 3: Wadi Rum · Dead Sea · Aqaba',
    ],
    highlights: ['Amman & Jerash', 'Kings Road castles', 'Full day at Petra', 'Wadi Rum, Dead Sea & Aqaba'],
    includes: ['Private car with professional driver'],
    optionals: [
      'Dead Sea Private Beach with Lunch: $45 per person',
      'Jeep Tour in Wadi Rum: $30 per person',
      'Bubble Tent upgrade: $95 per person',
      'Regular Tent: $45 per person',
      'Optional guide (under 8 guests): 120 JD — for 8 or more guests, a guide is mandatory',
    ],
    whatsappMessage: "Hi! I'm interested in the Complete Jordan 4-Day tour",
    popular: true,
  },
];

export const tourCategories = [
  { id: 'all', labelKey: 'filter_all' as const },
  { id: 'dead-sea', labelKey: 'filter_dead_sea' as const },
  { id: 'madaba', labelKey: 'filter_madaba' as const },
  { id: 'jerash', labelKey: 'filter_jerash' as const },
  { id: 'amman', labelKey: 'filter_amman' as const },
  { id: 'petra', labelKey: 'filter_petra' as const },
  { id: 'multi-day', labelKey: 'filter_multi_day' as const },
];

/** Per-person price for the Nth guest tier (2 → 20% off, 3 → 30% off, 4 → 40% off). */
export function tierPrice(basePrice: number, guests: 2 | 3 | 4): number {
  const factor = { 2: 0.8, 3: 0.7, 4: 0.6 }[guests];
  const value = basePrice * factor;
  return Math.round(value * 100) / 100;
}

/**
 * Total price for a group: guest 1 pays full base price; each additional
 * guest pays their own tier rate (2nd −20%, 3rd −30%, 4th −40%).
 * e.g. base $160 → 2 guests $288, 3 guests $400, 4 guests $496.
 */
export function groupTotal(basePrice: number, guests: 1 | 2 | 3 | 4): number {
  let total = basePrice;
  for (let n = 2 as 2 | 3 | 4; n <= guests; n++) total += tierPrice(basePrice, n);
  return Math.round(total * 100) / 100;
}

export function formatPrice(value: number): string {
  return `$${Math.ceil(value)}`;
}

export function getWhatsAppLink(message: string): string {
  const phone = '962796544443';
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}
