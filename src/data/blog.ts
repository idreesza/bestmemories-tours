export interface BlogSection {
  heading?: string;
  paragraphs: string[];
}

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  /** First published (ISO date). */
  date: string;
  /** Last updated (ISO date); shown on the page and used as dateModified. */
  updated?: string;
  /** Author byline; defaults to "Written by our Amman-based guides". */
  author?: string;
  image: string;
  imageAlt?: string;
  sections: BlogSection[];
  /** Per-post FAQ block, also emitted as FAQPage JSON-LD. */
  faqs?: BlogFaq[];
  /** Slugs of related blog posts to cross-link (topic cluster). */
  related?: string[];
  /** Internal links to relevant tour/destination pages. */
  relatedLinks?: { label: string; path: string }[];
}

const originalPosts: BlogPost[] = [
  {
    slug: 'best-time-to-visit-jordan',
    title: 'The Best Time to Visit Jordan: A Month-by-Month Guide',
    seoTitle: 'Best Time to Visit Jordan — Month-by-Month Guide | Best Memories',
    metaDescription:
      'When should you visit Jordan? A local guide breaks down Jordan weather by season — Petra, Wadi Rum, the Dead Sea and Aqaba — month by month.',
    excerpt:
      'Spring roses in Petra, summer stars in Wadi Rum, winter warmth at the Dead Sea — a local guide explains exactly when to come and why.',
    date: '2026-05-14',
    image: '/images/blog/best-time-to-visit-jordan.jpg',
    imageAlt: 'Green spring hills of northern Jordan with blooming black iris wildflowers',
    sections: [
      {
        paragraphs: [
          'After fifteen years of guiding travelers across Jordan, the question we hear most is simple: when should we come? The honest answer is that Jordan works year-round — but each season rewards a different kind of trip. Here is how we advise our own guests.',
        ],
      },
      {
        heading: 'Spring (March–May): the golden season',
        paragraphs: [
          'Spring is Jordan at its finest. Daytime temperatures sit between 20 and 28°C, the northern hills around Ajloun and Jerash turn green, and the black iris — our national flower — blooms across the highlands. Petra is comfortable all day, and Wadi Rum evenings are warm enough to linger by the campfire. This is peak season, so book guides and desert camps a few weeks ahead.',
        ],
      },
      {
        heading: 'Summer (June–August): desert nights and Red Sea days',
        paragraphs: [
          'Summer afternoons reach 35°C+ in the valleys, but Jordan is a dry heat and mornings stay very usable — we simply start Petra at 6:30 am and rest at midday. Wadi Rum is glorious at night, Aqaba turns into a Red Sea playground, and the Wadi Mujib Siq Trail (open April–October) is at its refreshing best. Hotel prices also dip in summer.',
        ],
      },
      {
        heading: 'Autumn (September–November): spring without the crowds',
        paragraphs: [
          'October and November mirror spring temperatures with quieter trails. The light turns soft and golden — photographers, this is your season. The Dead Sea is perfect for swimming well into November.',
        ],
      },
      {
        heading: 'Winter (December–February): the insider secret',
        paragraphs: [
          'Winter Jordan is short-sleeve weather at the Dead Sea and Aqaba (both 20°C+ most days) while Amman and Petra turn crisp — pack layers. Sites are blissfully empty; you may have the Monastery at Petra entirely to yourself. Occasional rain or even snow in Amman just makes the mint tea taste better.',
          'Whenever you come, a private guide bends the day around the weather — early starts in summer, sunny-side routes in winter. Tell us your dates on WhatsApp and we will build the right itinerary around them.',
        ],
      },
    ],
  },
  {
    slug: 'petra-visitor-guide',
    title: 'Visiting Petra: A Complete First-Timer\'s Guide from a Local',
    seoTitle: 'Petra Visitor Guide — Tickets, Trails & Tips from a Local | Best Memories',
    metaDescription:
      'Everything first-time visitors need to know about Petra: tickets and the Jordan Pass, the best trails, how long to spend, what to wear, and local tips.',
    excerpt:
      'Tickets, trails, timing and the mistakes everyone makes — a licensed Petra guide shares everything a first-time visitor needs to know.',
    date: '2026-04-02',
    image: '/images/blog/petra-visitor-guide.jpg',
    imageAlt: 'The Treasury facade at Petra seen from the end of the Siq canyon',
    sections: [
      {
        paragraphs: [
          'Petra is enormous — over 60 square kilometers of carved mountains — and most day visitors see barely a tenth of it. With a little planning, you can see the parts that matter most, at the hours when they are most beautiful. Here is how we guide it.',
        ],
      },
      {
        heading: 'Tickets and the Jordan Pass',
        paragraphs: [
          'A one-day ticket costs 50 JOD, two days 55 JOD. Most travelers should instead buy the Jordan Pass online before arrival: from 70 JOD it bundles Petra, Wadi Rum, Jerash and 30+ other sites and waives your visa fee if you stay at least three nights. It pays for itself with Petra alone.',
        ],
      },
      {
        heading: 'The classic route — and when to walk it',
        paragraphs: [
          'Enter at 6–7 am if you can. The Siq is cool and echoing at that hour, and you may reach the Treasury before the crowds. From there continue through the Street of Facades to the Theatre and Royal Tombs, then along the Colonnaded Street to the Great Temple. Save the Monastery climb (800 steps, 40–60 minutes up) for late morning when its plaza is in shade — the cafe at the top serves the best-earned lemon-mint in Jordan.',
          'For the famous Treasury-from-above photo, the Al-Khubtha trail from the Royal Tombs is the safe, legal route with a spectacular viewpoint.',
        ],
      },
      {
        heading: 'What to wear and bring',
        paragraphs: [
          'Real walking shoes (the sand hides ankle-turning stones), a hat, sunscreen, and 1.5–2 liters of water per person. Winter mornings in the Siq are cold; summer middays demand shade breaks. Cash for tea stalls and tips.',
        ],
      },
      {
        heading: 'Is a guide worth it?',
        paragraphs: [
          'We are biased — but Petra without context is just beautiful rock. A licensed guide reads the Nabataean water channels, the tomb facades and the Greek inscriptions, takes you off the main flow to quiet corners, and paces the day to your energy. Our full-day private tour includes pickup from anywhere in Jordan, entrance, guide and lunch.',
        ],
      },
    ],
  },
  {
    slug: 'wadi-rum-camping-guide',
    title: 'Sleeping in Wadi Rum: Bedouin Camps vs Bubble Tents',
    seoTitle: 'Wadi Rum Camps Guide — Bedouin Camps vs Bubble Tents | Best Memories',
    metaDescription:
      'Should you sleep in a traditional Bedouin camp or a luxury bubble tent in Wadi Rum? A local guide compares options, prices and what a desert night is really like.',
    excerpt:
      'Zarb dinners, star-filled skies and the great bubble-tent question — what a night in the Wadi Rum desert is really like, and how to choose your camp.',
    date: '2026-03-10',
    image: '/images/blog/wadi-rum-camping-guide.jpg',
    imageAlt: 'Bubble tent and Bedouin camp at dusk in the Wadi Rum desert',
    sections: [
      {
        paragraphs: [
          'Ask our guests for the single best moment of their Jordan trip and the same answer keeps coming back: the night in Wadi Rum. The desert at night is a different planet — silent, cold-aired, and roofed with more stars than most people have ever seen. The only real question is what kind of camp suits you.',
        ],
      },
      {
        heading: 'Traditional Bedouin camps',
        paragraphs: [
          'The classic experience: goat-hair and canvas tents with proper beds, shared bathrooms, and a communal tent where dinner comes out of the zarb — a barbecue buried in the sand for hours until the lamb falls apart. Evenings mean sweet tea, oud music and conversation around the fire. Expect to pay roughly $40–70 per person including dinner and breakfast. This is where the desert feels most like itself.',
        ],
      },
      {
        heading: 'Luxury and bubble camps',
        paragraphs: [
          'At the other end: climate-controlled domes with panoramic transparent walls, private bathrooms, and beds facing the stars. You fall asleep watching the Milky Way from your pillow. Prices run $150–350 per night. It is unashamedly romantic — honeymooners, this is your tent.',
          'Between the two extremes sit dozens of mid-range camps with private bathrooms and semi-panoramic tents around $80–150. Every camp includes dinner and breakfast; jeep tours are arranged separately or through your guide.',
        ],
      },
      {
        heading: 'What every camp night includes',
        paragraphs: [
          'Sunset from a high dune, the zarb dinner, silence you can hear, and a dawn that turns the cliffs from grey to blazing orange in minutes. Bring a warm layer even in August — the desert drops 15 degrees after dark — plus a headlamp and a power bank.',
          'We work with trusted camps in every category and match guests to the right one as part of our Wadi Rum and multi-day tours. Tell us your style on WhatsApp and consider it handled.',
        ],
      },
    ],
  },
  {
    slug: 'jordan-7-day-itinerary',
    title: 'The Perfect 7-Day Jordan Itinerary (By Locals Who Drive It Weekly)',
    seoTitle: '7-Day Jordan Itinerary — Petra, Wadi Rum, Dead Sea | Best Memories',
    metaDescription:
      'A local tour company\'s ideal one-week Jordan route: Amman, Jerash, the Dead Sea, Petra, Wadi Rum and Aqaba — with timing, logistics and insider tips.',
    excerpt:
      'One week, the whole Kingdom: the exact route our guides recommend, from Roman Jerash to the Red Sea, with the timing that makes it effortless.',
    date: '2026-02-18',
    image: '/images/blog/jordan-7-day-itinerary.jpg',
    imageAlt: 'A car on an open desert highway heading toward the mountains of southern Jordan',
    sections: [
      {
        paragraphs: [
          'Seven days is the sweet spot for Jordan: enough to see every headline sight without ever feeling rushed. This is the route we drive with guests week after week, refined over hundreds of trips.',
        ],
      },
      {
        heading: 'Days 1–2: Amman and the Roman north',
        paragraphs: [
          'Land in Amman and ease in: Citadel, Roman Theatre, knafeh downtown, sunset from Rainbow Street. Day two heads north to Jerash — the best-preserved Roman city outside Italy — with Ajloun Castle and its green forest reserve after lunch.',
        ],
      },
      {
        heading: 'Day 3: Madaba, Mount Nebo and the Dead Sea',
        paragraphs: [
          'Drive the short biblical circuit: the 6th-century mosaic map in Madaba, Moses\' view from Mount Nebo, then down to 430 meters below sea level for an afternoon floating in the Dead Sea. Sleep at a Dead Sea resort — sunset over the water is unmissable.',
        ],
      },
      {
        heading: 'Days 4–5: Petra, properly',
        paragraphs: [
          'Take the King\'s Highway south with stops at Kerak\'s Crusader castle or the Dana Biosphere viewpoint. Give Petra a full day (see our Petra guide for the ideal route), and if energy allows, add the candlelit Petra by Night show. Two nights in Wadi Musa keeps mornings unhurried.',
        ],
      },
      {
        heading: 'Days 6–7: Wadi Rum and the Red Sea',
        paragraphs: [
          'An hour from Petra, swap the vehicle for a Bedouin 4x4: jeep safari all afternoon, sunset on a dune, zarb dinner and a night under the stars. Day seven finishes at Aqaba for Red Sea snorkeling and a seafood lunch before the drive or flight home.',
          'The whole route runs beautifully with one private guide and driver throughout — one WhatsApp message and we take care of hotels, camps, entrances and timing. It is exactly what our Classical Jordan tours are built from.',
        ],
      },
    ],
  },
  {
    slug: 'dead-sea-tips',
    title: '12 Things to Know Before You Float in the Dead Sea',
    seoTitle: 'Dead Sea Tips — 12 Things to Know Before You Float | Best Memories',
    metaDescription:
      'Local tips for the Dead Sea: how to float safely, mud bath rules, what to bring, what to avoid, and the best beaches on the Jordanian side.',
    excerpt:
      'Don\'t shave that morning, guard your eyes, and leave the silver jewelry at home — a dozen hard-earned tips for the world\'s strangest swim.',
    date: '2026-01-22',
    image: '/images/blog/dead-sea-tips.jpg',
    imageAlt: 'A traveler floating on their back in the Dead Sea with salt-crusted shore',
    sections: [
      {
        paragraphs: [
          'Floating in the Dead Sea looks effortless in the photos — and it is, once you know the rules. After years of taking guests down to the lowest point on Earth, here is everything we tell them on the drive.',
        ],
      },
      {
        heading: 'Before you get in',
        paragraphs: [
          'Do not shave the same day — the salt finds every micro-cut instantly. Take off silver jewelry; the minerals blacken it in minutes. Wear an older swimsuit, as the minerals can tinge fabrics. And bring water shoes: the shore is crusted with beautiful but sharp salt crystals.',
        ],
      },
      {
        heading: 'In the water',
        paragraphs: [
          'Walk in slowly, sit back as if into an armchair, and let the water lift your legs — you cannot sink. Never dive or splash, and keep the water strictly out of your eyes and mouth; if it gets in, rinse immediately at the beach showers. Float on your back, not your front. Fifteen to twenty minutes is plenty per session.',
        ],
      },
      {
        heading: 'The mud ritual',
        paragraphs: [
          'The black mud is the Dead Sea\'s real luxury — the same mineral mud sold in spas worldwide. Smear it on generously, let it dry for ten minutes in the sun, then rinse in the sea. Your skin will feel remarkable for days.',
        ],
      },
      {
        heading: 'Practicalities',
        paragraphs: [
          'On the Jordanian side, the comfortable access points are the beach resorts and Amman Beach, all with showers, pools and towels — wild shoreline access is unsafe due to sinkholes. Go morning or late afternoon in summer; winter is superbly mild. The Dead Sea pairs perfectly with the Baptism Site (20 minutes) or the Wadi Mujib Siq Trail (10 minutes) — both combinations we run as private day tours from Amman.',
        ],
      },
    ],
  },
  {
    slug: 'jordan-pass-guide',
    title: 'Is the Jordan Pass Worth It? The Complete Breakdown',
    seoTitle: 'Jordan Pass Guide — Is It Worth It? Full Breakdown | Best Memories',
    metaDescription:
      'The Jordan Pass explained: prices, which sites are included, visa fee waiver rules, and exactly when it saves you money — with the math done for you.',
    excerpt:
      'One purchase that covers your visa, Petra, Wadi Rum, Jerash and 30+ sites — here\'s the simple math on when the Jordan Pass pays off.',
    date: '2025-12-09',
    image: '/images/blog/jordan-pass-guide.jpg',
    imageAlt: 'Traveler holding a passport and sightseeing pass at an ancient site entrance in Jordan',
    sections: [
      {
        paragraphs: [
          'The Jordan Pass is the rare tourism bundle that is almost always worth buying — but "almost" deserves an explanation. Here is the complete breakdown we give our guests.',
        ],
      },
      {
        heading: 'What it is and what it costs',
        paragraphs: [
          'The Jordan Pass is an official government package bought online before your trip. It comes in three tiers, differing only in Petra days: Jordan Wanderer (70 JOD, 1 day at Petra), Jordan Explorer (75 JOD, 2 days), and Jordan Expert (80 JOD, 3 days). All tiers include 36+ attractions: Wadi Rum, Jerash, Amman Citadel, Ajloun, Kerak, Umm Qais, Madaba sites and more.',
        ],
      },
      {
        heading: 'The visa waiver — the real trick',
        paragraphs: [
          'If you stay at least three nights in Jordan, the Pass waives the 40 JOD tourist visa fee on arrival. Add Petra\'s standalone 50 JOD ticket, and the math is over: 40 + 50 = 90 JOD of value against a 70 JOD pass, before you have visited a single other site.',
        ],
      },
      {
        heading: 'When it is NOT worth it',
        paragraphs: [
          'Skip it if you stay fewer than three nights (no visa waiver), enter on a cruise-day visit to Aqaba\'s free-visa zone, or genuinely will not visit Petra. Note the Baptism Site, Petra by Night, and the Wadi Mujib trails are not included.',
        ],
      },
      {
        heading: 'How to use it',
        paragraphs: [
          'Buy at jordanpass.jo before arrival, keep the PDF on your phone, show it at immigration instead of paying the visa, and scan it at each site\'s ticket office. It is valid 12 months from purchase and two weeks from first site use.',
          'All our private tours are priced with or without entrance fees, so Jordan Pass holders pay less — just tell us you have one when booking on WhatsApp.',
        ],
      },
    ],
  },
];

import { cityGuidePosts } from './blog-posts/city-guides';
import { planningPosts } from './blog-posts/planning-guides';
import { itineraryPosts } from './blog-posts/itineraries';
import { practicalPosts } from './blog-posts/practical-guides';
import { ammanDeepDivePosts } from './blog-posts/amman-deep-dives';
import { petraDeepDivePosts } from './blog-posts/petra-deep-dives';
import { regionalDeepDivePosts } from './blog-posts/regional-deep-dives';
import { deadSeaDeepDivePosts } from './blog-posts/dead-sea-deep-dives';
import { foodGuidePostsA } from './blog-posts/food-guides-a';
import { foodGuidePostsB } from './blog-posts/food-guides-b';
import { seoPlanningPosts } from './blog-posts/seo-planning-cluster';
import { seoNorthNaturePosts } from './blog-posts/seo-north-nature-cluster';
import { seoSouthPosts } from './blog-posts/seo-south-cluster';

export const blogPosts: BlogPost[] = [
  ...originalPosts,
  ...cityGuidePosts,
  ...planningPosts,
  ...itineraryPosts,
  ...practicalPosts,
  ...ammanDeepDivePosts,
  ...petraDeepDivePosts,
  ...regionalDeepDivePosts,
  ...deadSeaDeepDivePosts,
  ...foodGuidePostsA,
  ...foodGuidePostsB,
  ...seoPlanningPosts,
  ...seoNorthNaturePosts,
  ...seoSouthPosts,
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
