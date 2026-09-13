import { BUSINESS } from '@/data/business';
import { CANCELLATION_POLICY, PAYMENT_POLICY } from '@/data/policies';

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalPageData {
  slug: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}

export const legalPages: LegalPageData[] = [
  {
    slug: 'privacy-policy',
    seoTitle: 'Privacy Policy | Best Memories Tour Guides & Drivers',
    metaDescription:
      'How Best Memories Tour Guides & Drivers collects, uses and protects your personal information when you browse our site, contact us or book a tour.',
    h1: 'Privacy Policy',
    lastUpdated: 'September 13, 2026',
    intro:
      `Best Memories Tour Guides & Drivers ("we", "us") respects your privacy. This policy explains what personal information we collect through bestmemories.tours, how we use it, and the choices you have.`,
    sections: [
      {
        heading: 'Information We Collect',
        paragraphs: ['We only collect information you choose to share with us:'],
        bullets: [
          'Contact details — your name, email address and phone number when you submit our contact or custom tour form.',
          'Booking details — trip dates, group size, tour preferences and any special requirements you mention.',
          'Account details — if you sign in, we receive your name and email address from your chosen sign-in provider (Google, Apple, GitHub or email).',
          'Messages — the content of messages you send us via the contact form, email or WhatsApp.',
          'Request metadata — the IP address associated with a submitted quote or contact form, used to identify the request source and help prevent abuse.',
        ],
      },
      {
        heading: 'How We Use Your Information',
        bullets: [
          'To respond to your enquiries and prepare tour quotes.',
          'To organize and operate your booked tours, including pickup arrangements.',
          'To communicate with you about your booking via email or WhatsApp.',
          'To improve our website and services.',
        ],
      },
      {
        heading: 'What We Do Not Do',
        bullets: [
          'We do not sell, rent or trade your personal information to anyone.',
          'We do not send marketing emails unless you have asked us to.',
          'We do not collect payment card details through this website — payments are arranged directly with you.',
        ],
      },
      {
        heading: 'WhatsApp Communication',
        paragraphs: [
          'Many of our bookings happen over WhatsApp. When you contact us on WhatsApp, your use of that service is also governed by WhatsApp\u2019s own privacy policy. We only use your WhatsApp number to communicate about your enquiry or booking.',
        ],
      },
      {
        heading: 'Data Storage & Security',
        paragraphs: [
          'Contact form submissions are stored securely in our database and are accessible only to our team. We keep your information only as long as needed to handle your enquiry or booking, and to meet any legal record-keeping requirements.',
        ],
      },
      {
        heading: 'Your Rights',
        paragraphs: [
          `You may ask us at any time to see, correct or delete the personal information we hold about you. Email us at ${BUSINESS.email} or message us on WhatsApp at ${BUSINESS.phoneDisplay} and we will respond promptly. If you are in the European Union, you also have the rights provided by the GDPR, including the right to lodge a complaint with your local supervisory authority.`,
        ],
      },
      {
        heading: 'Cookies & Analytics',
        paragraphs: [
          'Our website uses only essential browser storage — for example, to remember your language preference and to keep you signed in. We do not use advertising cookies or third-party ad trackers.',
        ],
      },
      {
        heading: 'Changes to This Policy',
        paragraphs: [
          'If we update this policy, we will post the new version on this page with a revised "last updated" date.',
        ],
      },
      {
        heading: 'Contact Us',
        paragraphs: [
          `Questions about this policy? Contact Best Memories Tour Guides & Drivers, ${BUSINESS.city}, ${BUSINESS.country} — email ${BUSINESS.email} or WhatsApp ${BUSINESS.phoneDisplay}.`,
        ],
      },
    ],
  },
  {
    slug: 'terms',
    seoTitle: 'Terms & Conditions | Best Memories Tour Guides & Drivers',
    metaDescription:
      'The terms and conditions that apply when you book a private tour in Jordan with Best Memories Tour Guides & Drivers.',
    h1: 'Terms & Conditions',
    lastUpdated: 'July 2, 2026',
    intro:
      'These terms apply to all tours and transport services booked with Best Memories Tour Guides & Drivers. By confirming a booking, you agree to the terms below.',
    sections: [
      {
        heading: 'Our Services',
        paragraphs: [
          'We provide private guided tours and driver services across Jordan, led by licensed local guides and experienced drivers. Tour descriptions, durations and inclusions are listed on each tour page. Anything not listed as included is excluded.',
        ],
      },
      {
        heading: 'Bookings & Payment',
        bullets: [
          'Bookings are confirmed by WhatsApp or email once we have agreed the itinerary, date and price.',
          `${PAYMENT_POLICY.upfrontDeposit}; ${PAYMENT_POLICY.remainingBalance.toLowerCase()}. The booking is not confirmed until the deposit is received and verified.`,
          `${CANCELLATION_POLICY.minimumBooking}. This separate minimum booking condition is distinct from the payment schedule, even though both currently use 60%.`,
          'Prices are quoted in US dollars (USD); payment can also be made in Jordanian dinars (JOD) at the prevailing rate.',
          'Payment is made in cash or by bank transfer as agreed at booking. We never ask for card details through this website.',
          'Entrance fees, meals and other items are included only where the tour page or your quote says so.',
        ],
      },
      {
        heading: 'Your Responsibilities',
        bullets: [
          'Provide accurate information about your group size, pickup location and any special needs.',
          'Arrive on time for agreed pickups; significant delays may shorten the tour itinerary.',
          'Carry valid travel documents and any required visas. The Jordan Pass, where relevant, is your responsibility unless agreed otherwise.',
          'Follow the reasonable safety instructions of your guide and driver, especially on hikes and adventure activities.',
        ],
      },
      {
        heading: 'Health & Fitness',
        paragraphs: [
          'Some tours involve walking, hiking, swimming or exposure to heat. Please tell us in advance about any medical conditions or mobility limitations so we can adapt the itinerary. You participate in physical activities at your own risk and should ensure they are suitable for your fitness level.',
        ],
      },
      {
        heading: 'Travel Insurance',
        paragraphs: [
          'Travel insurance is not included in any tour price. We strongly recommend that all guests carry travel insurance covering medical care, trip cancellation and adventure activities where relevant.',
        ],
      },
      {
        heading: 'Itinerary Changes',
        paragraphs: [
          'We may adjust an itinerary where required by weather, road conditions, site closures or safety considerations. Where a significant change is needed, we will offer the best available alternative. If an attraction closes unexpectedly, entrance fees paid for that attraction will be refunded or an alternative visit arranged.',
        ],
      },
      {
        heading: 'Cancellation & Refunds',
        bullets: [
          CANCELLATION_POLICY.moreThanSeventyTwoHours,
          CANCELLATION_POLICY.atOrWithinSeventyTwoHours,
          'Every cancellation remains a request pending staff and payment processing. No refund is issued automatically.',
        ],
      },
      {
        heading: 'Liability',
        paragraphs: [
          'We operate with licensed guides, insured vehicles and careful attention to safety. To the extent permitted by Jordanian law, our liability is limited to the value of the services booked with us. We are not liable for losses caused by events beyond our reasonable control, including weather, government action, or the acts of third-party providers such as hotels, camps and boat operators, though we will always assist in resolving any issue.',
        ],
      },
      {
        heading: 'Governing Law',
        paragraphs: [
          'These terms are governed by the laws of the Hashemite Kingdom of Jordan.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: [
          `Best Memories Tour Guides & Drivers, ${BUSINESS.city}, ${BUSINESS.country} — email ${BUSINESS.email}, WhatsApp ${BUSINESS.phoneDisplay}.`,
        ],
      },
    ],
  },
  {
    slug: 'cancellation-policy',
    seoTitle: 'Booking & Cancellation Policy | Best Memories Tours Jordan',
    metaDescription:
      'Our booking and cancellation terms, including the published refund windows and minimum booking condition for private Jordan tours.',
    h1: 'Booking & Cancellation Policy',
    lastUpdated: 'July 2, 2026',
    intro:
      'The refund amount depends on when we receive your cancellation request. More than 72 hours before the tour receives 50% of the upfront deposit, and because the deposit is 60% of the total tour price, that equals 30% of the total; at or within 72 hours receives 0%.',
    sections: [
      {
        heading: 'Cancellation Refunds',
        bullets: [
          CANCELLATION_POLICY.moreThanSeventyTwoHours,
          CANCELLATION_POLICY.atOrWithinSeventyTwoHours,
          'Every cancellation remains a request pending staff and payment processing. No refund is issued automatically.',
        ],
      },
      {
        heading: 'Rescheduling',
        paragraphs: [
          'Rescheduling is free whenever your new date is available — even at short notice. If your flight is delayed or your plans shift, message us on WhatsApp and we will do our best to move your tour rather than cancel it.',
        ],
      },
      {
        heading: 'Minimum Booking Condition',
        bullets: [
          `${CANCELLATION_POLICY.minimumBooking}.`,
          `This is a separate minimum booking condition. The payment schedule is ${PAYMENT_POLICY.upfrontDeposit.toLowerCase()} and ${PAYMENT_POLICY.remainingBalance.toLowerCase()}.`,
          'Any eligible refund is returned by the same method it was paid, normally within 7 business days after confirmation.',
        ],
      },
      {
        heading: 'Weather & Safety Cancellations',
        paragraphs: [
          'If we must cancel or cut short a tour for weather or safety reasons (for example, flash-flood risk in Wadi Mujib or sandstorms in Wadi Rum), we will offer a full refund for the affected portion or a free alternative tour — your choice.',
        ],
      },
      {
        heading: 'No-Shows',
        paragraphs: [
          'If you do not appear at the agreed pickup point and we cannot reach you within a reasonable time, the tour is treated as cancelled on the day and any non-recoverable costs may be charged. Please keep WhatsApp available on your travel day so we can coordinate.',
        ],
      },
      {
        heading: 'How to Cancel or Reschedule',
        paragraphs: [
          `Simply message us on WhatsApp at ${BUSINESS.phoneDisplay} or email ${BUSINESS.email}. Cancellations are effective from the time we receive your message.`,
        ],
      },
    ],
  },
];

export function getLegalPageBySlug(slug: string): LegalPageData | undefined {
  return legalPages.find((p) => p.slug === slug);
}
