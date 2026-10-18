export const TRIPADVISOR_URL =
  'https://www.tripadvisor.com/Attraction_Review-g293986-d26456508-Reviews-Best_Memories_Tour_Guides_and_Drivers-Amman_Amman_Governorate.html';

export const BUSINESS = {
  name: 'Best Memories Tour Guides & Drivers',
  shortName: 'Best Memories',
  domain: 'https://bestmemories.tours',
  email: 'info@bestmemories.tours',
  phoneE164: '+962796544443',
  phoneDisplay: '+962 79 654 4443',
  whatsappNumber: '962796544443',
  foundingYear: 2011,
  city: 'Amman',
  country: 'Jordan',
  countryCode: 'JO',
  openingHours: 'Mo-Su 01:00-14:00,17:30-22:00',
  sameAs: [
    TRIPADVISOR_URL,
    'https://maps.google.com/?cid=18175275683528544661',
  ],
  languagesSpoken: ['English', 'Arabic', 'French', 'Spanish', 'Chinese', 'Italian', 'Portuguese'],
} as const;

export function yearsInBusiness(): number {
  return new Date().getFullYear() - BUSINESS.foundingYear;
}

export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${BUSINESS.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
