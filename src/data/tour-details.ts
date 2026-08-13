export interface TourFaq {
  q: string;
  a: string;
}

export interface TourDetail {
  tourId: string;
  slug: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  durationLabel: string;
  priceLabel: string;
  tourType: string;
  categoryLabel: string;
  longDescription: string[];
  notIncluded: string[];
  faqs: TourFaq[];
  relatedTours: string[];
}

export const tourDetails: TourDetail[] = [
  {
    tourId: 'petra-wadi-rum-2day',
    slug: 'petra-wadi-rum-2-day-tour',
    seoTitle: 'Petra, Wadi Rum & Dead Sea 2-Day Private Tour | Best Memories Jordan',
    metaDescription:
      'Petra, a Wadi Rum overnight camp and a Dead Sea float in one 2-day private tour with your own driver. From $300. WhatsApp to book.',
    h1: 'Petra + Wadi Rum + Dead Sea 2-Day Tour',
    durationLabel: '2 days / 1 night',
    priceLabel: 'From $300 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'Multi-Day',
    longDescription: [
      "Jordan's two most iconic destinations deserve more than a rushed day trip — this two-day private tour gives each of them the time they deserve. Day one is all about Petra. After early hotel pickup we drive south to the Rose-Red City, where your licensed guide walks you through the Siq to the Treasury and onward through the Royal Tombs, the Theatre and the Colonnaded Street. With a full day on site, you can climb to the Monastery or the High Place of Sacrifice without watching the clock. In the late afternoon we drive one hour south to Wadi Rum, where your Bedouin camp awaits with dinner cooked in a traditional zarb earth oven.",
      'After a night under some of the clearest starry skies on the planet, day two begins with sunrise over the desert and a Bedouin breakfast. Your 4x4 jeep safari then covers the best of Wadi Rum — Lawrence Spring, Khazali Canyon, the red dunes and natural rock bridges — before we drive you back to Amman, the Dead Sea or Aqaba. Camp categories range from authentic Bedouin tents to luxury bubble domes; tell us your style and budget on WhatsApp and we tailor the itinerary to you.',
    ],
    notIncluded: ['Entrance fees (Petra 50 JD, Wadi Rum 7 JD — or Jordan Pass)', 'Licensed site guides (optional)', 'Jeep tour in Wadi Rum ($30/person, optional)', 'Bubble tent upgrade ($95/person, optional)', 'Dead Sea private beach with lunch ($45/person, optional)', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'What kind of accommodation is included in Wadi Rum?',
        a: 'The standard price includes a private tent with proper beds and shared bathrooms at an authentic Bedouin camp, plus dinner and breakfast. Upgrades to camps with private bathrooms or luxury bubble tents with panoramic domes are available.',
      },
      {
        q: 'How much time do we actually spend inside Petra?',
        a: 'A full day — typically 6 to 8 hours on site. That is enough for the main trail plus one big climb such as the Monastery, at a comfortable pace with a lunch break.',
      },
      {
        q: 'Where can the tour start and end?',
        a: 'Pickup and drop-off are flexible: Amman, the Dead Sea, Madaba, or Aqaba. Many guests start in Amman and finish in Aqaba to continue to the Red Sea — the price stays the same.',
      },
      {
        q: 'Is this tour suitable for families?',
        a: 'Very much so. Children love the desert camp and jeep safari, and the private format means the pace is always yours. Family tents are available at most camps.',
      },
      {
        q: 'What should we pack for the overnight desert stay?',
        a: 'A warm layer (desert nights are cold, even in summer), comfortable walking shoes, sun protection, a flashlight or headlamp, and a power bank. Luggage stays safely in the vehicle; bring a small overnight bag to the camp.',
      },
    ],
    relatedTours: ['classical-jordan-3day', 'petra-wadi-rum-aqaba-2day', 'dead-sea-baptism'],
  },
  {
    tourId: 'classical-jordan-3day',
    slug: 'classical-jordan-3-day-tour',
    seoTitle: 'Best of Jordan 3-Day Private Tour — Jerash, Petra, Wadi Rum & Dead Sea | Best Memories',
    metaDescription:
      'The best of Jordan in 3 days: Jerash, a full day at Petra, a Wadi Rum desert night and a Dead Sea float — with your private driver. From $550. Book on WhatsApp.',
    h1: 'Best of Jordan 3-Day Tour',
    durationLabel: '3 days / 2 nights',
    priceLabel: 'From $550 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'Multi-Day',
    longDescription: [
      "If you have three days in Jordan, this is the itinerary we recommend to almost everyone. Day one explores the north: the remarkably preserved Roman city of Jerash — colonnaded streets, temples and theatres often called the Pompeii of the East — followed by Amman's Citadel, Roman Theatre and the downtown souks, ending with dinner on Rainbow Street. Day two heads south along the ancient King's Highway to Petra for a full day inside the Rose-Red City with your licensed guide: the Siq, the Treasury, the Royal Tombs, and time for the Monastery climb.",
      'In the evening we continue to Wadi Rum, where a Bedouin camp, zarb dinner and a sky full of stars await. Day three opens with sunrise over the desert and a 4x4 jeep safari through Lawrence Spring, Khazali Canyon and the red dunes. On the drive back north we stop at the Dead Sea for a float at the lowest point on Earth — the perfect finale before drop-off at your Amman hotel or the airport. Two nights of accommodation, all entrance fees, transport and guiding are included; the exact hotel and camp category is tailored to your budget.',
    ],
    notIncluded: ['Entrance fees (or Jordan Pass)', 'Accommodation (Regular Tent $45/person, Bubble Tent $95/person, optional)', 'Jeep tour in Wadi Rum ($30/person, optional)', 'Dead Sea private beach with lunch ($45/person, optional)', 'Lunches and drinks', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'Which nights are included and where do we sleep?',
        a: 'Night one is in a Petra hotel (Wadi Musa) and night two at a Wadi Rum desert camp. Both are included, with categories from comfortable 3-star to luxury — tell us your preference and we quote accordingly.',
      },
      {
        q: 'Can the 3-day itinerary be customized?',
        a: 'Completely. Swap Jerash for Madaba and Mount Nebo, add the Baptism Site, or finish in Aqaba instead of Amman — the tour is private, so the route is built around you.',
      },
      {
        q: 'Does the price include all entrance fees?',
        a: 'Yes — Jerash, Amman Citadel, Petra and the Wadi Rum protected area are all included, along with transport, guide, accommodation and daily breakfast plus dinner at the camp.',
      },
      {
        q: 'Is this tour good for first-time visitors to Jordan?',
        a: "It is designed exactly for that: the country's three pillars — Roman Jerash and Amman, Nabataean Petra, and the Wadi Rum desert — plus a Dead Sea float, in one seamless private journey.",
      },
      {
        q: 'How much driving is involved each day?',
        a: 'Day one stays around Amman and Jerash (about 2 hours total). Day two has the longest drive, roughly 3.5 hours to Petra. Day three returns north with a Dead Sea stop (about 4 hours split across the day). All in a private air-conditioned vehicle.',
      },
    ],
    relatedTours: ['petra-wadi-rum-2day', 'kings-road-3day', 'complete-jordan-4day'],
  },
  {
    tourId: 'dead-sea-baptism',
    slug: 'dead-sea-baptism-site-tour',
    seoTitle: 'Dead Sea & Baptism Site Private Day Tour | Best Memories Jordan',
    metaDescription:
      'Float in the Dead Sea with private beach access and lunch included, then visit Bethany Beyond the Jordan — the Baptism Site of Jesus. From $135.',
    h1: 'Dead Sea & Baptism Site Tour',
    durationLabel: '8 hours',
    priceLabel: 'From $135 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'Wellness, Religious',
    longDescription: [
      'Two of the Jordan Valley\'s most extraordinary places sit just twenty minutes apart — and this private day tour combines them perfectly. We start at Bethany Beyond the Jordan, the UNESCO World Heritage Site where John the Baptist baptized Jesus. Your guide walks you through the archaeological remains of Byzantine churches, baptism pools and hermit caves down to the reed-lined banks of the Jordan River itself, one of the most moving experiences in the Holy Land regardless of your faith.',
      "From there we descend to the lowest point on Earth: the Dead Sea, 430 meters below sea level. At a private beach resort you'll float effortlessly on water nearly ten times saltier than the ocean — an experience impossible anywhere else — then cover yourself in the famous mineral-rich black mud that spas around the world import at great expense. Showers, pools, towels and changing rooms are all available at the resort, and there is time for lunch overlooking the water. By late afternoon we return you to your hotel in Amman, relaxed, salt-scrubbed and glowing. Bring a swimsuit, water shoes and a sense of wonder.",
    ],
    notIncluded: ['Baptism Site entrance (12 JD — or Jordan Pass)', 'Spa treatments (optional)', 'Personal expenses', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'Is the Dead Sea resort entrance included?',
        a: 'Yes — the price includes day access to a quality beach resort with pools, showers, changing rooms and towels, plus the Baptism Site entrance and guided visit, private transport and hotel pickup.',
      },
      {
        q: 'Can I be baptized or renew baptism vows at the Baptism Site?',
        a: 'Yes. Pilgrims can enter the Jordan River at the designated area. If you would like a ceremony, tell us in advance and we help arrange it with the site authorities.',
      },
      {
        q: 'Is floating in the Dead Sea safe for non-swimmers?',
        a: 'Yes — the density of the water keeps everyone afloat effortlessly. Just avoid splashing water in your eyes, do not shave the same day, and limit floats to 15–20 minutes at a time.',
      },
      {
        q: 'What should I bring for the Dead Sea?',
        a: 'A swimsuit, water shoes (the shore is rocky and salt-crusted), sunscreen, and a change of clothes. Towels are provided at the resort. Leave silver jewelry at the hotel — the minerals tarnish it instantly.',
      },
      {
        q: 'Can we add Mount Nebo or Madaba to this tour?',
        a: 'Yes — both sit on the road between Amman and the Dead Sea. Adding them turns the day into our popular Biblical Jordan combination; ask on WhatsApp and we adjust the quote.',
      },
    ],
    relatedTours: ['madaba-nebo', 'madaba-dead-sea-baptism', 'dead-sea-pink-pools'],
  },
  {
    tourId: 'jerash-amman',
    slug: 'jerash-amman-city-tour',
    seoTitle: 'Jerash & Amman City Private Day Tour | Best Memories Jordan',
    metaDescription:
      "Explore Amman's Blue Mosque, Citadel and Roman Theater, then the Roman ruins of Jerash — private car with professional driver. From $100. WhatsApp booking.",
    h1: 'Amman City Tour + Jerash',
    durationLabel: '8 hours',
    priceLabel: 'From $100 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'Historical, Roman',
    longDescription: [
      "Northern Jordan holds one of the ancient world's great surprises: Jerash, the best-preserved Roman provincial city outside Italy. This private day tour begins there in the morning, when the light is soft and the crowds are thin. Your guide leads you under Hadrian's Arch and into a city frozen in the 2nd century — the immense Oval Plaza ringed by Ionic columns, the mile-long Cardo Maximus still rutted by Roman chariot wheels, the Temple of Artemis, and the South Theatre, where the acoustics are so perfect a whisper carries to the top row.",
      "After lunch we return to Amman for the capital's highlights. The Citadel crowns the city's highest hill with the Temple of Hercules and Umayyad Palace, overlooking a sea of white houses spread across nineteen hills. Below, the 6,000-seat Roman Theatre anchors the old downtown, where we walk through the gold souk and spice market and taste Jordan's most famous street food — hot knafeh from Habibah, a local institution since 1951. The day blends two millennia of history with the everyday energy of the modern Middle East, all at your own pace with your own guide and driver.",
    ],
    notIncluded: ['Entrance fees (Jerash 10 JD, Citadel 3 JD, Roman Theater 2 JD — or Jordan Pass)', 'Licensed site guides (optional)', 'Lunch', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'How much time do we spend at Jerash?',
        a: 'Around 2.5 to 3 hours — enough to walk the full Cardo, visit both theatres and the Temple of Artemis at a relaxed pace. History lovers can extend it; the tour is private.',
      },
      {
        q: 'Are the Jerash and Citadel entrance fees included?',
        a: 'Yes, all entrance fees — Jerash, Amman Citadel and the Roman Theatre — are included, along with the guide, private vehicle, street-food tasting and hotel pickup.',
      },
      {
        q: 'Is this tour available from the Dead Sea?',
        a: 'Yes. Pickup from Dead Sea hotels adds about an hour each way; we simply start earlier. Amman, Madaba and airport pickups are also available.',
      },
      {
        q: 'How much walking is involved?',
        a: 'Expect 3–4 km across the day on mostly flat but uneven ancient stone. Comfortable shoes are essential; the pace is entirely up to you.',
      },
      {
        q: 'Can we add Ajloun Castle to this tour?',
        a: 'Yes — Ajloun is 30 minutes from Jerash and combines beautifully. The day becomes about 10 hours; ask us on WhatsApp for the combined quote.',
      },
    ],
    relatedTours: ['jerash-ajloun', 'classical-jordan-3day', 'madaba-nebo'],
  },
  {
    tourId: 'madaba-nebo',
    slug: 'madaba-mount-nebo-tour',
    seoTitle: 'Madaba Churches, Mount Nebo & Seven Sleepers Private Tour | Best Memories',
    metaDescription:
      "Visit Madaba's 6th-century mosaic map, Moses' viewpoint at Mount Nebo and the Cave of the Seven Sleepers with your private driver. From $100. Book by WhatsApp.",
    h1: 'Madaba + Mount Nebo + The Seven Sleepers',
    durationLabel: '7 hours',
    priceLabel: 'From $100 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'Religious, Historical',
    longDescription: [
      'Half an hour southwest of Amman lie two of the most significant sites in the Christian world — and this private tour covers both without rushing. In Madaba, the City of Mosaics, your guide takes you into the Greek Orthodox Church of St. George to see the famous 6th-century Madaba Map: two million tesserae forming the oldest surviving map of the Holy Land, with Jerusalem, the Dead Sea and the Jordan River all clearly labeled in Byzantine Greek. We also visit a working mosaic workshop where artisans keep the 1,500-year-old craft alive.',
      "From Madaba it's a ten-minute drive to Mount Nebo, the windswept summit where, according to the Bible, Moses looked out over the Promised Land he would never enter. On a clear day the view sweeps across the Jordan Valley to the Dead Sea, Jericho and even the towers of Jerusalem. The modern Memorial Church of Moses shelters some of Jordan's finest Byzantine floor mosaics, and the iconic Brazen Serpent sculpture marks the summit. The tour works beautifully as a first-day introduction to Jordan or combined with a Dead Sea afternoon — ask us and we'll tailor it.",
    ],
    notIncluded: ['Entrance fees (Madaba Churches 11 JD, Mount Nebo 3 JD — or Jordan Pass)', 'Licensed site guides (optional)', 'Lunch', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'How long does the Madaba and Mount Nebo tour take?',
        a: 'About 5 hours door to door from Amman, including unhurried visits to both sites. Morning and afternoon departures are available.',
      },
      {
        q: 'Can this tour be combined with the Dead Sea?',
        a: 'Yes — it is our most popular combination. Madaba and Mount Nebo in the morning, then a Dead Sea float in the afternoon makes a perfect full day.',
      },
      {
        q: 'Are entrance fees to the church and Mount Nebo included?',
        a: 'Yes, entrance to St. George Church, Mount Nebo and transport with a private guide are all included in the price.',
      },
      {
        q: 'Is Mount Nebo visit suitable for travelers with limited mobility?',
        a: 'Mostly yes — the site is compact with paved paths and only gentle slopes, and the viewpoint is a short walk from the parking area.',
      },
      {
        q: 'What is the best time of day for the view from Mount Nebo?',
        a: 'Morning usually offers the clearest air for seeing the Dead Sea and Jericho. In summer, haze builds by midday, so we recommend the earlier departure.',
      },
    ],
    relatedTours: ['dead-sea-baptism', 'madaba-nebo-baptism', 'jerash-amman'],
  },
];

export function getTourDetailBySlug(slug: string): TourDetail | undefined {
  return tourDetails.find((t) => t.slug === slug);
}

export function getTourDetailByTourId(tourId: string): TourDetail | undefined {
  return tourDetails.find((t) => t.tourId === tourId);
}
