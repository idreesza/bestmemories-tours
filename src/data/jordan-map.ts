export type JordanMapPlace = {
  id: string;
  name: string;
  emoji: string;
  region: string;
  summary: string;
  top: number;
  left: number;
  latitude: number;
  longitude: number;
};

export type RouteEstimate = {
  distanceKm: number;
  driveTime: string;
  route: string;
};

export const jordanMapPlaces: JordanMapPlace[] = [
  {
    id: 'amman',
    name: 'Amman',
    emoji: '🎭',
    region: 'Central Jordan',
    summary: "Jordan's hilltop capital and the usual starting point for a first visit.",
    top: 45,
    left: 41,
    latitude: 31.9539,
    longitude: 35.9106,
  },
  {
    id: 'petra',
    name: 'Petra',
    emoji: '🏛️',
    region: 'Southern Jordan',
    summary: 'The rose-red Nabataean city near Wadi Musa, reached through the Siq.',
    top: 69,
    left: 31,
    latitude: 30.3285,
    longitude: 35.4444,
  },
  {
    id: 'wadi-rum',
    name: 'Wadi Rum',
    emoji: '⛺',
    region: 'Southern Jordan',
    summary: 'The Valley of the Moon: red desert, Bedouin camps and 4x4 landscapes.',
    top: 81,
    left: 42,
    latitude: 29.5764,
    longitude: 35.4207,
  },
  {
    id: 'aqaba',
    name: 'Aqaba',
    emoji: '🐬',
    region: 'Red Sea coast',
    summary: "Jordan's only coastal city, with warm water, coral reefs and a relaxed waterfront.",
    top: 88,
    left: 28,
    latitude: 29.5321,
    longitude: 35.0063,
  },
  {
    id: 'dead-sea',
    name: 'Dead Sea',
    emoji: '🌊',
    region: 'Jordan Valley',
    summary: 'The lowest point on Earth, west of Madaba and southwest of Amman.',
    top: 52.5,
    left: 33.2,
    latitude: 31.559,
    longitude: 35.4732,
  },
  {
    id: 'queen-alia-airport',
    name: 'Queen Alia Airport',
    emoji: '✈️',
    region: 'South of Amman',
    summary: 'Queen Alia International Airport (AMM), Jordan’s main gateway, about 35 km south of Amman with private airport transfers to Amman, Petra and the Dead Sea.',
    top: 49,
    left: 48.5,
    latitude: 31.7226,
    longitude: 35.9932,
  },
  {
    id: 'jerash',
    name: 'Jerash',
    emoji: '🏛️',
    region: 'Northern Jordan',
    summary: 'A remarkably preserved Roman city about an hour north of Amman.',
    top: 37.8,
    left: 42.4,
    latitude: 32.2747,
    longitude: 35.8916,
  },
  {
    id: 'ajloun',
    name: 'Ajloun',
    emoji: '🏰',
    region: 'Northern Jordan',
    summary: "A green hill region known for Ajloun Castle and Jordan's forest reserve.",
    top: 36.6,
    left: 40.4,
    latitude: 32.3333,
    longitude: 35.75,
  },
  {
    id: 'umm-qais',
    name: 'Umm Qais',
    emoji: '🏛️',
    region: 'Northern Jordan',
    summary: 'Greco-Roman ruins with broad views toward the Sea of Galilee and Golan Heights.',
    top: 52.3,
    left: 63,
    latitude: 32.6532,
    longitude: 35.6846,
  },
  {
    id: 'madaba',
    name: 'Madaba',
    emoji: '⛪',
    region: 'Central Jordan',
    summary: 'The City of Mosaics, home to the famous sixth-century Madaba Map.',
    top: 49,
    left: 40,
    latitude: 31.7167,
    longitude: 35.7931,
  },
  {
    id: 'mount-nebo',
    name: 'Mount Nebo',
    emoji: '🏔️',
    region: 'Central Jordan',
    summary: 'A panoramic biblical viewpoint above the Jordan Valley near Madaba.',
    top: 48.7,
    left: 37.7,
    latitude: 31.7667,
    longitude: 35.725,
  },
  {
    id: 'baptism-site',
    name: 'Baptism Site',
    emoji: '🕊️',
    region: 'Jordan Valley',
    summary: 'Bethany Beyond the Jordan, the UNESCO-listed baptism site on the east bank.',
    top: 43,
    left: 36,
    latitude: 31.8361,
    longitude: 35.5453,
  },
  {
    id: 'main-hot-springs',
    name: "Ma'in Hot Springs",
    emoji: '♨️',
    region: 'Central Jordan',
    summary: 'Naturally heated waterfalls and pools in a canyon south of Madaba.',
    top: 52,
    left: 39,
    latitude: 31.7167,
    longitude: 35.6,
  },
  {
    id: 'kerak',
    name: 'Karak',
    emoji: '🏰',
    region: 'Southern Jordan',
    summary: 'A hilltop Crusader castle on the historic Kings Highway.',
    top: 55.2,
    left: 38.6,
    latitude: 31.1853,
    longitude: 35.7048,
  },
  {
    id: 'irbid',
    name: 'Irbid',
    emoji: '🏙️',
    region: 'Northern Jordan',
    summary: 'Jordan’s northern university city and a base for exploring the north.',
    top: 32.5,
    left: 40.1,
    latitude: 32.5569,
    longitude: 35.8469,
  },
];

const routeEstimates: Record<string, RouteEstimate> = {
  'amman|petra': { distanceKm: 235, driveTime: 'about 3 hours', route: 'Desert Highway' },
  'amman|wadi-rum': { distanceKm: 320, driveTime: 'about 4 hours', route: 'Desert Highway' },
  'amman|aqaba': { distanceKm: 330, driveTime: 'about 4 hours', route: 'Desert Highway' },
  'amman|dead-sea': { distanceKm: 55, driveTime: 'about 1 hour', route: 'Jordan Valley road' },
  'amman|jerash': { distanceKm: 50, driveTime: 'about 1 hour', route: 'North Highway' },
  'amman|madaba': { distanceKm: 35, driveTime: 'about 45 minutes', route: 'Airport road' },
  'amman|queen-alia-airport': { distanceKm: 35, driveTime: 'about 35 minutes', route: 'Airport road' },
  'amman|mount-nebo': { distanceKm: 45, driveTime: 'about 1 hour', route: 'Madaba road' },
  'amman|umm-qais': { distanceKm: 120, driveTime: 'about 2 hours', route: 'Northern route' },
  'aqaba|wadi-rum': { distanceKm: 70, driveTime: 'about 1 hour', route: 'Desert road' },
  'dead-sea|madaba': { distanceKm: 35, driveTime: 'about 45 minutes', route: 'Jordan Valley road' },
  'dead-sea|petra': { distanceKm: 190, driveTime: 'about 3 hours', route: 'Dead Sea Highway' },
  'jerash|ajloun': { distanceKm: 25, driveTime: 'about 40 minutes', route: 'Northern hills road' },
  'madaba|mount-nebo': { distanceKm: 10, driveTime: 'about 20 minutes', route: 'Local road' },
  'madaba|queen-alia-airport': { distanceKm: 25, driveTime: 'about 30 minutes', route: 'Airport road' },
  'petra|aqaba': { distanceKm: 125, driveTime: 'about 2 hours', route: 'Desert Highway' },
  'petra|wadi-rum': { distanceKm: 110, driveTime: 'about 1.5 hours', route: 'Desert Highway' },
  'wadi-rum|dead-sea': { distanceKm: 275, driveTime: 'about 3.5 hours', route: 'Desert Highway' },
};

function routeKey(first: string, second: string) {
  return [first, second].sort().join('|');
}

function haversineKilometres(first: JordanMapPlace, second: JordanMapPlace) {
  const earthRadius = 6371;
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
  const latitudeDelta = toRadians(second.latitude - first.latitude);
  const longitudeDelta = toRadians(second.longitude - first.longitude);
  const firstLatitude = toRadians(first.latitude);
  const secondLatitude = toRadians(second.latitude);
  const a =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(firstLatitude) * Math.cos(secondLatitude) * Math.sin(longitudeDelta / 2) ** 2;
  return earthRadius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function getJordanRouteEstimate(firstId: string, secondId: string): RouteEstimate {
  if (firstId === secondId) {
    return { distanceKm: 0, driveTime: 'Choose two places', route: '—' };
  }
  const knownRoute = routeEstimates[routeKey(firstId, secondId)];
  if (knownRoute) return knownRoute;

  const first = jordanMapPlaces.find((place) => place.id === firstId);
  const second = jordanMapPlaces.find((place) => place.id === secondId);
  if (!first || !second) {
    return { distanceKm: 0, driveTime: 'Choose two places', route: '—' };
  }

  const distanceKm = Math.round(haversineKilometres(first, second) * 1.25);
  const hours = distanceKm / 72;
  const driveTime = hours < 1 ? `about ${Math.max(20, Math.round(hours * 60))} minutes` : `about ${hours.toFixed(1)} hours`;
  return { distanceKm, driveTime, route: 'Typical road estimate' };
}

export const jordanMapFaqs = [
  {
    q: 'Where is Jordan located?',
    a: 'Jordan is in the Middle East, east of Israel and the West Bank, south of Syria, west of Iraq and north of Saudi Arabia. It has a short Red Sea coastline at Aqaba.',
  },
  {
    q: 'Where is Amman in Jordan?',
    a: 'Amman is in north-central Jordan and is the country’s capital. Most international visitors arrive through Queen Alia International Airport, about 35 km south of central Amman.',
  },
  {
    q: 'Where is Queen Alia International Airport?',
    a: 'Queen Alia International Airport is south of Amman, near the main airport road to Madaba. It is Jordan’s primary international gateway and is about 35 km from central Amman.',
  },
  {
    q: 'How far is Amman from Petra?',
    a: 'The road distance from Amman to the Petra Visitor Centre in Wadi Musa is approximately 235 km via the Desert Highway, usually around three hours by car. The scenic Kings Highway takes longer.',
  },
  {
    q: 'How far is Petra from Wadi Rum?',
    a: 'Petra and Wadi Rum are about 110 km apart by road, normally around 1.5 hours. They are the easiest major attractions to combine on a southern Jordan itinerary.',
  },
  {
    q: 'How far is Amman from the Dead Sea?',
    a: 'The Dead Sea is roughly 55 km from Amman, usually about one hour by car depending on your hotel and the beach access point.',
  },
  {
    q: 'How far is Amman from Wadi Rum or Aqaba?',
    a: 'Amman to Wadi Rum is about 320 km and around four hours by road. Amman to Aqaba is about 330 km and also takes roughly four hours on the Desert Highway.',
  },
  {
    q: 'Can I visit Petra and Wadi Rum in the same day?',
    a: 'You can travel between them in the same day, but seeing both properly in one day is rushed. Most travelers spend a full day at Petra, then sleep in Wadi Rum or arrive for a late-afternoon desert experience.',
  },
  {
    q: 'How many days do I need in Jordan?',
    a: 'Five to seven days is a comfortable first trip: Amman and the north, Petra, Wadi Rum, the Dead Sea and optionally Aqaba. Three or four days can cover the highlights with a tighter schedule.',
  },
  {
    q: 'What is the best time to visit Jordan?',
    a: 'Spring and autumn usually offer the most comfortable sightseeing temperatures. Petra and Wadi Rum can be hot in summer and cold at night in winter, so the best month depends on whether you prioritize hiking, desert camping or warm water in Aqaba.',
  },
  {
    q: 'Is Jordan safe for tourists?',
    a: 'Jordan’s main tourist routes are well established and visitors commonly travel between Amman, Petra, Wadi Rum, the Dead Sea and Aqaba. Check your government’s latest travel advice, avoid border areas without local guidance, and follow local instructions.',
  },
  {
    q: 'Do I need a visa to visit Jordan?',
    a: 'Visa rules depend on your nationality, entry point and trip length. Check the latest requirements with the Jordanian embassy or official tourism and border authorities before booking flights.',
  },
  {
    q: 'What is the Jordan Pass and is it worth it?',
    a: 'The Jordan Pass bundles entry to many attractions and can include a Petra visit. Whether it saves money depends on your nationality, stay length and the sites on your itinerary, so compare the current pass options with individual entrance fees.',
  },
  {
    q: 'What currency is used in Jordan?',
    a: 'Jordan uses the Jordanian dinar (JOD). Cards are common in hotels and larger businesses, while cash is useful for small restaurants, local shops, tips and some entry points.',
  },
  {
    q: 'What should I wear in Jordan?',
    a: 'Light, breathable clothing and comfortable walking shoes work well. Modest clothing is respectful at religious sites and in smaller towns; bring a layer for cool evenings and a scarf or cover-up for mosque visits.',
  },
  {
    q: 'Can I float in the Dead Sea?',
    a: 'Yes. The very salty water makes floating easy, but do not swim with open cuts, avoid splashing your eyes, and rinse off after your visit. Water shoes are useful because the shore can be sharp.',
  },
  {
    q: 'Is it better to rent a car or hire a driver in Jordan?',
    a: 'Renting can work for confident drivers on the main highways. A private driver is often easier for first-time visitors because city traffic, mountain roads, parking and attraction timing are handled for you.',
  },
];