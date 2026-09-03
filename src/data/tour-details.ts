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
  {
    tourId: 'dead-sea-pink-pools',
    slug: 'dead-sea-pink-pools-salt-beach-tour',
    seoTitle: 'Dead Sea Pink Pools & Salt Beach Private Day Tour | Best Memories Jordan',
    metaDescription:
      "Visit the Dead Sea's surreal Pink Pools and crystal Salt Beach, then float at a private beach with lunch included. From $160. Book on WhatsApp.",
    h1: 'Dead Sea + Pink Pools + Salt Beach Tour',
    durationLabel: '8 hours',
    priceLabel: 'From $160 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'Wellness, Photography',
    longDescription: [
      "The Dead Sea most travelers see is only half the story. Along its southern shores, evaporation ponds and mineral deposits have created two of Jordan's most photogenic natural wonders: the Pink Pools, where high salinity and algae turn the water shades of rose and magenta, and the Salt Beach, where the shoreline is crusted in brilliant white crystal formations that look like snow under the desert sun. This private day tour takes you to both — places most group tours skip entirely — with time to wander, photograph and simply stare.",
      "The day starts with hotel pickup in Amman and a scenic descent to 430 meters below sea level, the lowest point on Earth. After exploring the Pink Pools and crunching across the crystal Salt Beach, we head to a private beach resort where lunch is included and you can float effortlessly in water nearly ten times saltier than the ocean, then cover yourself in the famous mineral-rich black mud. Showers, pools, towels and changing rooms are all on hand. Bring a swimsuit, water shoes and a camera with plenty of storage — this is the most Instagrammed day trip we run.",
    ],
    notIncluded: ['Spa treatments (optional)', 'Personal expenses', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'What exactly are the Pink Pools?',
        a: 'They are hyper-saline pools along the southern Dead Sea where salt-loving algae and minerals tint the water pink. The intensity of the color varies with season and sunlight — it is usually strongest in the warmer months and around midday light.',
      },
      {
        q: 'Is lunch and beach access included in the price?',
        a: 'Yes — the tour includes lunch, day access to a private beach resort with pools, showers, towels and changing rooms, and private transport with hotel pickup and drop-off.',
      },
      {
        q: 'Can we swim in the Pink Pools themselves?',
        a: 'No — the Pink Pools are for viewing and photography only, as the concentrated brine and soft salt flats are not safe for swimming. Your Dead Sea float happens afterwards at the private beach resort.',
      },
      {
        q: 'What should I wear and bring?',
        a: 'A swimsuit for the beach, sturdy water shoes or sandals (salt crystals are sharp), sunscreen, sunglasses and a hat. Avoid shaving the same day and keep silver jewelry at the hotel — the minerals tarnish it.',
      },
      {
        q: 'Is this tour suitable for children?',
        a: 'Yes. Kids love the salt formations, and the private beach resort is family friendly with pools and shallow entry points. The private format means we set the pace around your family.',
      },
    ],
    relatedTours: ['dead-sea-baptism', 'dead-sea-main-hot-springs', 'madaba-dead-sea-baptism'],
  },
  {
    tourId: 'dead-sea-main-hot-springs',
    slug: 'dead-sea-main-hot-springs-tour',
    seoTitle: "Dead Sea & Ma'in Hot Springs Private Day Tour | Best Memories Jordan",
    metaDescription:
      "Soak under the thermal waterfalls of Ma'in Hot Springs and float in the Dead Sea in one private day tour from Amman. From $110. WhatsApp to book.",
    h1: "Dead Sea + Ma'in Hot Springs Tour",
    durationLabel: '8 hours',
    priceLabel: 'From $110 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'Wellness, Nature',
    longDescription: [
      "Hidden in a dramatic canyon 264 meters below sea level, Ma'in Hot Springs (Hammamat Ma'in) is one of Jordan's best-kept natural secrets: a series of thermal waterfalls that cascade down basalt cliffs into steaming pools, heated by underground lava fissures to a soothing 40–60°C. Romans traveled here for the mineral cures; today it remains the most spectacular natural spa in the country. This private tour pairs a long, lazy soak under the falls with the Dead Sea's famous float — two once-in-a-lifetime water experiences in a single day.",
      "After hotel pickup in Amman we wind down the mountain road into the Ma'in canyon, where you'll have ample time under the main waterfall and in the thermal pools. From there it is a short, scenic drive to the Dead Sea shore for an effortless float in water ten times saltier than the ocean, plus the optional mineral mud bath that spas worldwide try to imitate. You can keep it simple with public access or upgrade to a private beach resort with lunch — tell us your preference on WhatsApp and we tailor the day. By evening you are back at your hotel, thoroughly soaked, salted and relaxed.",
    ],
    notIncluded: ["Ma'in Hot Springs entry ($22/person, optional)", 'Dead Sea private beach with lunch ($45/person, optional)', 'Lunch and drinks', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: "How hot are the Ma'in Hot Springs?",
        a: 'The waterfalls and pools range from about 40°C to 60°C depending on the spot — genuinely hot, especially in the main falls. Most guests find 30–60 minutes of soaking ideal, with breaks to cool off.',
      },
      {
        q: 'Are the entrance fees included in the price?',
        a: "The base price covers your private car, professional driver and hotel pickup. Ma'in Hot Springs entry is $22 per person and the Dead Sea private beach with lunch is an optional $45 per person — we keep them separate so you only pay for what you want.",
      },
      {
        q: 'What is the best season for this tour?',
        a: "October through April is ideal — the hot springs are most enjoyable in cooler weather, and the Dead Sea stays warm year-round. In midsummer the canyon gets very hot, so we start earlier in the morning.",
      },
      {
        q: 'What should I bring?',
        a: 'A swimsuit, water shoes with grip (the rocks are slippery), a towel, sunscreen and a change of clothes. Lockers and changing facilities are available at both sites.',
      },
      {
        q: 'Can we combine this with Madaba or Mount Nebo?',
        a: "Yes — both sit close to the road between Amman and Ma'in. Adding a stop turns this into a fuller day; message us on WhatsApp and we adjust the itinerary and quote.",
      },
    ],
    relatedTours: ['dead-sea-baptism', 'dead-sea-pink-pools', 'madaba-nebo'],
  },
  {
    tourId: 'madaba-nebo-baptism',
    slug: 'madaba-mount-nebo-baptism-site-tour',
    seoTitle: 'Madaba, Mount Nebo & Baptism Site Private Day Tour | Best Memories Jordan',
    metaDescription:
      "One day through biblical Jordan: Madaba's mosaic map, Moses' view from Mount Nebo and the Baptism Site of Jesus on the Jordan River. From $100.",
    h1: 'Madaba + Mount Nebo + Baptism Site Tour',
    durationLabel: '8 hours',
    priceLabel: 'From $100 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'Religious, Historical',
    longDescription: [
      "This is the classic pilgrimage day through Jordan's biblical heartland, and it flows beautifully from hilltop to river valley. We begin in Madaba, the City of Mosaics, where the Greek Orthodox Church of St. George shelters the famous 6th-century Madaba Map — two million tesserae forming the oldest surviving map of the Holy Land. Ten minutes on, Mount Nebo rises above the Jordan Valley: the summit where, according to scripture, Moses looked out over the Promised Land. On a clear day the panorama sweeps across the Dead Sea to Jericho and the hills of Jerusalem.",
      "From Nebo we descend nearly a kilometer in altitude to Bethany Beyond the Jordan, the UNESCO World Heritage Site where John the Baptist baptized Jesus. Your visit winds past excavated Byzantine churches, ancient baptism pools and hermit caves to the reed-lined banks of the Jordan River itself — one of the most moving places in the Holy Land regardless of your faith. Pilgrims who wish to enter the river at the designated baptism area can do so; tell us in advance and we help arrange a ceremony. By late afternoon we return you to your Amman hotel with three of Christianity's greatest sites behind you in a single unhurried day.",
    ],
    notIncluded: ['Entrance fees (Madaba Churches 11 JD, Mount Nebo 3 JD, Baptism Site 12 JD — or Jordan Pass)', 'Licensed site guides (optional)', 'Lunch', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'Can I be baptized or renew vows at the Baptism Site?',
        a: 'Yes — pilgrims can enter the Jordan River at the designated area, and ceremonies can be arranged with the site authorities. Let us know in advance on WhatsApp and we handle the coordination.',
      },
      {
        q: 'How much time do we spend at each site?',
        a: 'Roughly an hour in Madaba, 45 minutes at Mount Nebo and 1.5–2 hours at the Baptism Site, which is visited with the official site shuttle and guide. The tour is private, so the balance is always adjustable.',
      },
      {
        q: 'Are the entrance fees included?',
        a: 'Entrance fees are paid separately (Madaba churches 11 JD, Mount Nebo 3 JD, Baptism Site 12 JD) or covered by the Jordan Pass. The price includes your private car, professional driver and hotel pickup.',
      },
      {
        q: 'Is this tour physically demanding?',
        a: 'No — all three sites involve gentle walking on maintained paths. Mount Nebo is compact and paved, and the Baptism Site walk to the river is flat, around 800 meters each way, with shade along the route.',
      },
      {
        q: 'Can we add the Dead Sea to this day?',
        a: 'Yes — the Dead Sea shore is 20 minutes from the Baptism Site. Swapping Mount Nebo time for a float, or extending the day, are both popular options; ask us for the combined quote.',
      },
    ],
    relatedTours: ['madaba-nebo', 'dead-sea-baptism', 'madaba-dead-sea-baptism'],
  },
  {
    tourId: 'madaba-dead-sea-baptism',
    slug: 'madaba-dead-sea-baptism-site-tour',
    seoTitle: 'Madaba, Dead Sea & Baptism Site Private Day Tour | Best Memories Jordan',
    metaDescription:
      "Madaba's mosaic churches, a Dead Sea float with private beach and lunch, and the Baptism Site of Jesus — one private day tour. From $150.",
    h1: 'Madaba + Dead Sea + Baptism Site Tour',
    durationLabel: '9 hours',
    priceLabel: 'From $150 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'Religious, Wellness',
    longDescription: [
      "History, faith and pure relaxation — this full-day private tour strings together the best of the Jordan Valley in one seamless loop. The morning belongs to Madaba, the City of Mosaics, where your visit to the Church of St. George reveals the 6th-century Madaba Map, the oldest surviving map of the Holy Land, followed by a stop at a working mosaic workshop where the 1,500-year-old craft is still practiced by hand. From there we drop below sea level into the Jordan Valley to Bethany Beyond the Jordan, the UNESCO-listed Baptism Site of Jesus, walking past Byzantine church ruins and baptism pools to the banks of the Jordan River.",
      "The afternoon is your reward: a private beach resort on the Dead Sea, with lunch included. Float effortlessly in water nearly ten times saltier than the ocean, coat yourself in the mineral-rich black mud, and rinse off in the resort's pools and showers before the drive back to Amman. It is a day that covers Byzantine art, the founding moment of Christianity and the strangest swim on Earth — and because the tour is private, every stop runs on your clock, not a bus schedule.",
    ],
    notIncluded: ['Baptism Site entrance (12 JD — or Jordan Pass)', 'Madaba churches entrance (11 JD — or Jordan Pass)', 'Spa treatments (optional)', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'What does the price include?',
        a: 'Private car with a professional driver, hotel pickup and drop-off, lunch, and day access to a private Dead Sea beach resort with pools, showers, towels and changing rooms.',
      },
      {
        q: 'In what order do we visit the sites?',
        a: 'Typically Madaba first, then the Baptism Site, ending with the Dead Sea so you can relax on the beach as long as you like. The tour is private, so the order can be flipped on request.',
      },
      {
        q: 'Is floating in the Dead Sea safe for non-swimmers?',
        a: 'Completely — the density of the water keeps everyone afloat without effort. Just avoid splashing water in your eyes, do not shave the same day, and limit floats to 15–20 minutes at a time.',
      },
      {
        q: 'What should I pack for this day?',
        a: 'A swimsuit, water shoes, sunscreen, a change of clothes and modest attire for the churches (shoulders and knees covered). Towels are provided at the beach resort.',
      },
      {
        q: 'Can Mount Nebo be added to this itinerary?',
        a: 'Yes — Mount Nebo is ten minutes from Madaba and adds about 45 minutes to the day. Ask on WhatsApp and we include it in your quote.',
      },
    ],
    relatedTours: ['dead-sea-baptism', 'madaba-nebo-baptism', 'dead-sea-pink-pools'],
  },
  {
    tourId: 'jerash-half-day',
    slug: 'jerash-half-day-tour',
    seoTitle: 'Jerash Half-Day Private Tour from Amman | Best Memories Jordan',
    metaDescription:
      'Explore Jerash, the best-preserved Roman city outside Italy, on an easy half-day private trip from Amman with your own driver. From $80. Book by WhatsApp.',
    h1: 'Jerash Half-Day Tour',
    durationLabel: '4 hours',
    priceLabel: 'From $80 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'Historical, Roman',
    longDescription: [
      "Less than an hour north of Amman lies one of the ancient world's great surprises: Jerash, the best-preserved Roman provincial city outside Italy. This half-day private tour is the most efficient way to see it — perfect for travelers with a spare morning or afternoon, a layover in Amman, or a first day in Jordan. You enter beneath Hadrian's Arch, built for the emperor's visit in 129 AD, and step into a city frozen in the 2nd century: the immense Oval Plaza ringed by 56 Ionic columns, the mile-long Cardo Maximus still rutted by chariot wheels, and the Temple of Artemis towering over it all.",
      "The South Theatre alone justifies the trip — 3,000 seats with acoustics so precise a whisper from the stage carries to the top row, and often a bagpiper (a quirk of Jordanian heritage) filling the cavea with sound. You'll have around two to three unhurried hours on site with the freedom to linger wherever the ruins grab you, before the comfortable drive back to your Amman hotel. Prefer to go deeper? A licensed local site guide can be arranged at the gate, or extend the day with Ajloun Castle — just ask.",
    ],
    notIncluded: ['Jerash entrance fee (10 JD — or Jordan Pass)', 'Licensed site guide (optional)', 'Lunch', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'How long is the drive from Amman to Jerash?',
        a: 'About 50 minutes each way in your private air-conditioned car. Morning departures are recommended for softer light and cooler temperatures on site.',
      },
      {
        q: 'Is the Jerash entrance fee included?',
        a: 'The entrance fee (10 JD, or free with the Jordan Pass) is paid at the gate. The tour price covers your private car, professional driver and hotel pickup and drop-off.',
      },
      {
        q: 'Is half a day really enough for Jerash?',
        a: 'Yes — two to three hours covers the full Cardo, both theatres, the Oval Plaza and the Temple of Artemis at a relaxed pace. History enthusiasts who want longer can upgrade to the full-day Jerash + Ajloun tour.',
      },
      {
        q: 'How much walking should I expect?',
        a: 'Around 2–3 km on mostly flat but uneven ancient stone. Comfortable closed shoes, a hat and water are essential, especially in summer.',
      },
      {
        q: 'Can this tour start from the airport or Dead Sea?',
        a: 'Yes — pickups from Queen Alia Airport, the Dead Sea hotels or Madaba are all possible. It also works well as a stop en route between the airport and northern Jordan; message us for timing.',
      },
    ],
    relatedTours: ['jerash-ajloun', 'jerash-amman', 'jerash-ajloun-umm-qais'],
  },
  {
    tourId: 'jerash-ajloun',
    slug: 'jerash-ajloun-castle-tour',
    seoTitle: 'Jerash & Ajloun Castle Private Day Tour from Amman | Best Memories',
    metaDescription:
      'Roman Jerash and the 12th-century hilltop fortress of Ajloun Castle in one private day tour from Amman. From $110. Instant WhatsApp booking.',
    h1: 'Jerash + Ajloun Castle Tour',
    durationLabel: '7 hours',
    priceLabel: 'From $110 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'Historical, Castles',
    longDescription: [
      "Northern Jordan packs two very different chapters of history into one green, hilly corner — and this private day tour covers both. The morning belongs to Jerash, the best-preserved Roman provincial city outside Italy: Hadrian's Arch, the colonnaded Oval Plaza, the chariot-rutted Cardo Maximus, the Temple of Artemis and the whisper-perfect South Theatre. With around three hours on site and no group to chase, you explore at exactly the pace the ruins deserve.",
      "Thirty minutes west, the road climbs through olive groves and pine forest to Ajloun Castle, the 12th-century fortress built by Izz al-Din Usama, a general of Saladin, to guard the iron mines and block Crusader expansion. Inside, a maze of vaulted halls, arrow slits and spiral stairs leads to ramparts with sweeping views over the Jordan Valley — on a clear day you can see all the way to the West Bank. The contrast is the point: imperial Rome in the morning, the age of Saladin in the afternoon, and the greenest scenery in Jordan in between. Lunch at a local Ajloun restaurant can be arranged on request.",
    ],
    notIncluded: ['Entrance fees (Jerash 10 JD, Ajloun Castle 3 JD — or Jordan Pass)', 'Licensed site guides (optional)', 'Lunch', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'How is the day typically structured?',
        a: 'Hotel pickup around 8:30–9:00, about three hours in Jerash, a 30-minute drive to Ajloun with lunch options en route, an hour or so at the castle, and return to Amman by late afternoon.',
      },
      {
        q: 'Are entrance fees included?',
        a: 'Entrance fees (Jerash 10 JD, Ajloun Castle 3 JD) are paid at the gates or covered by the Jordan Pass. The price includes your private car, professional driver and hotel pickup.',
      },
      {
        q: 'Is Ajloun Castle suitable for children and older travelers?',
        a: 'Yes, with light care — the castle involves stairs and some uneven passages, but visits are self-paced and the main halls and viewpoints are easily reached. Kids generally love exploring the towers.',
      },
      {
        q: 'What makes Ajloun different from Kerak and Shobak castles?',
        a: 'Kerak and Shobak were Crusader-built; Ajloun is the Muslim counterpart, built by Saladin\'s forces to oppose them. It is also the best-preserved of the three and sits in the greenest landscape in Jordan.',
      },
      {
        q: 'Can we extend this tour to Umm Qais?',
        a: 'Yes — adding Umm Qais and its views over the Sea of Galilee turns this into our 9-hour northern grand tour. See the Jerash + Ajloun + Umm Qais tour or ask us on WhatsApp.',
      },
    ],
    relatedTours: ['jerash-ajloun-umm-qais', 'jerash-half-day', 'jerash-amman'],
  },
  {
    tourId: 'jerash-ajloun-umm-qais',
    slug: 'jerash-ajloun-umm-qais-tour',
    seoTitle: 'Jerash, Ajloun & Umm Qais Private Day Tour | Best Memories Jordan',
    metaDescription:
      'The grand tour of northern Jordan: Roman Jerash, Ajloun Castle and Umm Qais overlooking the Sea of Galilee — private car and driver. From $150.',
    h1: 'Jerash + Ajloun + Umm Qais Tour',
    durationLabel: '9 hours',
    priceLabel: 'From $150 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'Historical, Scenic',
    longDescription: [
      "This is the definitive day in northern Jordan — three sites, three civilizations, and some of the most beautiful countryside in the Middle East. We start early at Jerash, walking under Hadrian's Arch into the best-preserved Roman provincial city outside Italy: the Oval Plaza, the mile-long Cardo, the Temple of Artemis and the South Theatre. Next comes Ajloun Castle, the 12th-century fortress of Saladin's general Izz al-Din Usama, whose ramparts survey the Jordan Valley from a forested hilltop.",
      "The finale is the most dramatic: Umm Qais, ancient Gadara of the Decapolis, perched on a promontory at the far northwestern tip of Jordan. Its ruins are built of black basalt — a striking contrast to Jerash's honey-colored limestone — and include a haunting basalt theatre and a colonnaded terrace whose view is unforgettable: the Sea of Galilee, the Golan Heights and the Yarmouk gorge spread out below in three countries' worth of panorama. Gadara is also where the Gospels place the miracle of the Gadarene swine, adding a biblical layer to the Roman one. Lunch at the famous terrace restaurant overlooking the lake can be arranged. It is a long, rich day — and with a private driver, it is entirely yours.",
    ],
    notIncluded: ['Entrance fees (Jerash 10 JD, Ajloun 3 JD, Umm Qais 5 JD — or Jordan Pass)', 'Licensed site guides (optional)', 'Lunch', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'How much driving does this tour involve?',
        a: 'Roughly 4 hours total, split into comfortable segments: Amman–Jerash (50 min), Jerash–Ajloun (30 min), Ajloun–Umm Qais (1 hr) and Umm Qais–Amman (about 1.5 hr), all in a private air-conditioned car.',
      },
      {
        q: 'What is special about Umm Qais compared to Jerash?',
        a: 'Umm Qais (ancient Gadara) is built of black basalt and sits on a promontory overlooking the Sea of Galilee and Golan Heights — the ruins are moodier and far less visited, and the view is among the best in Jordan.',
      },
      {
        q: 'Can we have lunch with a view of the Sea of Galilee?',
        a: 'Yes — the terrace restaurant at Umm Qais overlooks the lake and is a highlight in itself. We time the itinerary so you arrive for a late lunch; just ask us to reserve a table.',
      },
      {
        q: 'Is this day too long for children?',
        a: 'It is a full 9-hour day, but the drives are short and varied and each site offers space to run around. For families with young children we often suggest the shorter Jerash + Ajloun version instead.',
      },
      {
        q: 'When is the best time of year for this tour?',
        a: 'Spring (March–May) is spectacular, when the northern hills turn green and wildflowers cover the ruins. Autumn is a close second; in winter, clear days offer the sharpest views over the Sea of Galilee.',
      },
    ],
    relatedTours: ['jerash-ajloun', 'jerash-amman', 'classical-jordan-3day'],
  },
  {
    tourId: 'amman-half-day',
    slug: 'amman-city-half-day-tour',
    seoTitle: 'Amman City Half-Day Private Tour — Citadel, Roman Theater & Blue Mosque',
    metaDescription:
      "See Amman's essentials in half a day: the King Abdullah Blue Mosque, the ancient Citadel and the Roman Theater, with a private driver. From $30.",
    h1: 'Amman City Tour — Half Day',
    durationLabel: '4 hours',
    priceLabel: 'From $30 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'City, Historical',
    longDescription: [
      "Amman rewards even a few spare hours — and this compact private tour makes every one of them count. We start at the King Abdullah I Mosque, the 'Blue Mosque', whose magnificent blue-tiled dome shelters one of the largest prayer halls in Jordan; non-Muslim visitors are welcome, and it is one of the few mosques in the country open to tourists. From there we climb to the Citadel, the hill where Amman began: nine thousand years of continuous habitation crowned by the Roman Temple of Hercules, the Umayyad Palace and views over a sea of white houses spread across the capital's nineteen hills.",
      "Below the Citadel, carved into the hillside of the old downtown, waits the 6,000-seat Roman Theatre — still hosting concerts two millennia after it was built. There is time to sit in the ancient cavea, browse the small folklore museums flanking the stage, and feel the pulse of the surrounding souk district before we return you to your hotel. It is the perfect first morning in Jordan, a layover well spent, or a half day reclaimed between longer adventures — at the most accessible price of any tour we run.",
    ],
    notIncluded: ['Entrance fees (Citadel 3 JD, Roman Theater 2 JD — or Jordan Pass)', 'Licensed site guides (optional)', 'Lunch', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'Can non-Muslims visit the Blue Mosque?',
        a: 'Yes — the King Abdullah I Mosque is open to non-Muslim visitors outside prayer times. Modest dress is required; abayas are available for women at the entrance, and shoes are removed inside.',
      },
      {
        q: 'What is included for the $30 price?',
        a: 'A private car with a professional driver for the full half day, hotel pickup and drop-off, and routing between the Blue Mosque, Citadel and Roman Theater. Entrance fees are paid at the gates or covered by the Jordan Pass.',
      },
      {
        q: 'Morning or afternoon — which is better?',
        a: 'Morning offers cooler temperatures and the best light on the Citadel viewpoints. Afternoon departures work too and can end with sunset over the city from the Citadel walls.',
      },
      {
        q: 'How much walking is involved?',
        a: 'Light to moderate — around 1.5 km total, with some stairs at the Citadel and Theatre. The car brings you close to each entrance, making this one of our most accessible tours.',
      },
      {
        q: 'Can we extend it into a full day?',
        a: 'Easily — add Rainbow Street, the downtown souks and a museum of your choice with lunch included by upgrading to the Amman Full-Day tour, or bolt on Jerash for the classic combination.',
      },
    ],
    relatedTours: ['amman-full-day', 'jerash-amman', 'amman-dead-sea'],
  },
  {
    tourId: 'amman-full-day',
    slug: 'amman-city-full-day-tour',
    seoTitle: 'Amman City Full-Day Private Tour with Lunch | Best Memories Jordan',
    metaDescription:
      'Amman in depth: Blue Mosque, Citadel, Roman Theater, Rainbow Street, downtown souks and a museum of your choice — lunch included. From $70.',
    h1: 'Amman City Tour — Full Day',
    durationLabel: '8 hours',
    priceLabel: 'From $70 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'City, Cultural',
    longDescription: [
      "One of the Middle East's most underrated capitals deserves a full day — and this tour delivers Amman in depth, ancient and modern, with lunch included. The historical circuit covers the King Abdullah I 'Blue' Mosque with its striking blue-tiled dome, the Citadel with the Temple of Hercules and Umayyad Palace commanding views over nineteen hills, and the 6,000-seat Roman Theatre carved into the downtown hillside. Then the city comes alive: a walk through the gold souk and spice market of the old downtown, a taste of hot knafeh from Habibah — an Amman institution since 1951 — and the cafés and galleries of Rainbow Street in the elegant Jabal Amman district.",
      "The afternoon is yours to shape with a choice of one signature museum: the Royal Automobile Museum, with the late King Hussein's remarkable collection of cars and motorcycles; the Royal Tank Museum, the largest of its kind in the Middle East; or the Jordan Museum, home to some of the Dead Sea Scrolls and the 9,000-year-old Ain Ghazal statues — among the oldest human statues ever found. Lunch at a well-loved local restaurant is included, and with a private driver threading you through the city, you cover in one day what most visitors need three to find.",
    ],
    notIncluded: ['Entrance fees (Citadel 3 JD, Roman Theater 2 JD, chosen museum — or Jordan Pass)', 'Any extra museum (10 JD/person, optional)', 'Licensed site guides (optional)', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'Which museum should we choose?',
        a: 'Car lovers pick the Royal Automobile Museum, military history fans the Tank Museum, and archaeology enthusiasts the Jordan Museum with its Dead Sea Scrolls and Ain Ghazal statues. Want more than one? Extra museums are just 10 JD per person.',
      },
      {
        q: 'Is lunch really included?',
        a: 'Yes — lunch at a quality local restaurant is included in the price, along with your private car, professional driver and hotel pickup. Entrance fees are paid at the gates or covered by the Jordan Pass.',
      },
      {
        q: 'How does pricing work for groups of 3 or more?',
        a: 'The listed price covers the 1st guest with 20% off for the 2nd. For 3rd and 4th guests on this tour, message us on WhatsApp for a tailored group quote — larger groups often work out even better per person.',
      },
      {
        q: 'Is this tour good for foodies?',
        a: "Very — between the knafeh tasting, the spice souk and lunch at a local favorite, you'll sample the real flavors of Amman. Tell us your interests and we can weight the day further toward street food.",
      },
      {
        q: 'What should I wear?',
        a: 'Comfortable walking shoes and modest clothing for the mosque visit — shoulders and knees covered; abayas are provided for women at the mosque entrance. The rest of the day is casual.',
      },
    ],
    relatedTours: ['amman-half-day', 'jerash-amman', 'amman-madaba'],
  },
  {
    tourId: 'amman-dead-sea',
    slug: 'amman-city-dead-sea-tour',
    seoTitle: 'Amman City & Dead Sea Private Day Tour | Best Memories Jordan',
    metaDescription:
      "Amman's Blue Mosque, Citadel and Roman Theater in the morning, then float at the lowest point on Earth in the afternoon. From $100. WhatsApp to book.",
    h1: 'Amman City Tour + Dead Sea',
    durationLabel: '9 hours',
    priceLabel: 'From $100 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'City, Wellness',
    longDescription: [
      "History in the morning, weightlessness in the afternoon — this private day tour pairs Jordan's capital with its most surreal natural wonder. We begin among Amman's landmarks: the blue-tiled dome of the King Abdullah I Mosque, the ancient Citadel with the Temple of Hercules and sweeping views over the city's nineteen hills, and the 6,000-seat Roman Theatre carved into the downtown hillside, with time to wander the surrounding souks.",
      "Then the road drops — over a kilometer of descent in under an hour — to the shore of the Dead Sea, 430 meters below sea level, the lowest point on the surface of the Earth. Here the water is nearly ten times saltier than the ocean and floating is simply physics: lie back and the sea holds you up. Coat yourself in the mineral-rich black mud famous in spas worldwide, rinse off, and repeat until content. Upgrade to a private beach resort with lunch, pools and full facilities for $45 per person, or keep it simple — either way, you are back at your Amman hotel by evening having toured a 9,000-year-old city and swum in its strangest sea in a single day.",
    ],
    notIncluded: ['Entrance fees (Citadel 3 JD, Roman Theater 2 JD — or Jordan Pass)', 'Dead Sea private beach with lunch ($45/person, optional)', 'Licensed site guides (optional)', 'Lunch', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'Is beach access included in the price?',
        a: 'The base price includes your private car, driver and the full Amman circuit. Dead Sea access is flexible: the private beach resort with lunch, pools and towels is an optional $45 per person — most guests choose it for the comfort.',
      },
      {
        q: 'How long do we get at the Dead Sea?',
        a: 'Usually 2.5–3 hours, which is ample for two or three floats, a mud bath and lunch. As a private tour, the split between city and sea is always adjustable.',
      },
      {
        q: 'Do I need to be able to swim?',
        a: 'No — the density of the water keeps everyone on the surface effortlessly. Avoid splashing water in your eyes, skip shaving that morning, and limit each float to 15–20 minutes.',
      },
      {
        q: 'What should I bring?',
        a: 'A swimsuit, water shoes, sunscreen and a change of clothes for the Dead Sea, plus modest attire for the mosque visit in the morning. Towels are provided at the private beach resort.',
      },
      {
        q: 'Can we end the day at a Dead Sea hotel instead of returning to Amman?',
        a: 'Yes — drop-off at any Dead Sea resort is no problem and a popular way to start a relaxing stay. Just tell us when booking.',
      },
    ],
    relatedTours: ['amman-half-day', 'dead-sea-baptism', 'amman-madaba'],
  },
  {
    tourId: 'amman-madaba',
    slug: 'amman-city-madaba-tour',
    seoTitle: 'Amman City & Madaba Private Day Tour — Citadel, Mosaics & Mount Nebo',
    metaDescription:
      "Combine Amman's Citadel, Blue Mosque and Roman Theater with Madaba's mosaic map and the Mount Nebo panorama in one private day. From $100.",
    h1: 'Amman City Tour + Madaba',
    durationLabel: '9 hours',
    priceLabel: 'From $100 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'City, Religious',
    longDescription: [
      "Two capitals in one day — Jordan's modern one and its Byzantine one. The morning covers Amman's essential circuit: the blue-domed King Abdullah I Mosque, the hilltop Citadel where the Temple of Hercules and Umayyad Palace overlook nineteen hills of white houses, and the 6,000-seat Roman Theatre anchoring the old downtown. With a private driver, the pace is unhurried and the photo stops are yours to call.",
      "In the afternoon we drive thirty minutes southwest to Madaba, the City of Mosaics, where the Greek Orthodox Church of St. George guards the celebrated 6th-century Madaba Map — two million tesserae forming the oldest surviving map of the Holy Land. A visit to a working mosaic workshop shows how the 1,500-year-old craft survives today. Ten minutes further, Mount Nebo rises above the Jordan Valley: the summit where Moses looked over the Promised Land, with views stretching across the Dead Sea toward Jericho and Jerusalem on clear days. It is a day that spans Roman engineering, Byzantine artistry and biblical geography — and still gets you back to your hotel for dinner.",
    ],
    notIncluded: ['Entrance fees (Citadel 3 JD, Roman Theater 2 JD, Madaba Churches 11 JD, Mount Nebo 3 JD — or Jordan Pass)', 'Licensed site guides (optional)', 'Lunch', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'How is the day split between Amman and Madaba?',
        a: 'Roughly half and half — the morning in Amman (mosque, Citadel, theatre), then Madaba and Mount Nebo after lunch. As a private tour, the balance shifts however you like.',
      },
      {
        q: 'Are the entrance fees included?',
        a: 'Entrance fees are paid at each site or covered by the Jordan Pass. The price includes your private car, professional driver and hotel pickup and drop-off.',
      },
      {
        q: 'Is this a good first-day itinerary in Jordan?',
        a: "One of the best — it orients you in the capital, introduces the country's Roman and Byzantine layers, and the Mount Nebo panorama literally shows you the landscape your trip will explore.",
      },
      {
        q: 'What should I wear for the church and mosque visits?',
        a: 'Modest clothing with shoulders and knees covered works for both. Abayas are provided at the mosque entrance for women, and comfortable walking shoes are recommended throughout.',
      },
      {
        q: 'Can the Dead Sea be added to this day?',
        a: 'It makes for a very long day, so we usually suggest swapping Amman or Madaba time for the Dead Sea instead — see our Madaba + Dead Sea + Baptism Site tour, or ask us to customize.',
      },
    ],
    relatedTours: ['madaba-nebo', 'amman-full-day', 'jerash-amman'],
  },
  {
    tourId: 'petra-wadi-rum-aqaba-2day',
    slug: 'petra-wadi-rum-aqaba-2-day-tour',
    seoTitle: 'Petra, Wadi Rum, Aqaba & Dead Sea 2-Day Private Tour | Best Memories',
    metaDescription:
      'The southern grand slam: Petra, a Wadi Rum overnight camp, Red Sea Aqaba and a Dead Sea float — 2 days with a private driver. From $350.',
    h1: 'Petra + Wadi Rum + Dead Sea + Aqaba 2-Day Tour',
    durationLabel: '2 days / 1 night',
    priceLabel: 'From $350 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'Multi-Day',
    longDescription: [
      "Four of Jordan's greatest experiences — the Rose-Red City, the red desert, the Red Sea and the Dead Sea — packed into two extraordinary days with your own driver. Day one is devoted to Petra: after early pickup we drive south so you can walk the Siq to the Treasury with the morning light, then explore the Royal Tombs, the Theatre and the Colonnaded Street, with time for the Monastery climb if your legs agree. In the late afternoon we continue to Wadi Rum, where a Bedouin camp, a zarb dinner cooked in an underground earth oven and a sky overflowing with stars close out the day.",
      "Day two opens with desert sunrise and a Bedouin breakfast, followed by the optional 4x4 jeep safari past Lawrence Spring, Khazali Canyon and the great red dunes. Then it's an hour to Aqaba, Jordan's window on the Red Sea — stroll the corniche, swim or snorkel over coral reefs, and lunch on fresh seafood. The return drive north traces the Dead Sea Highway to a final stop at the lowest point on Earth for the float you've heard about, before drop-off in Amman or the Dead Sea resorts. Camp categories range from authentic tents to bubble domes; tell us your style on WhatsApp and we build the quote around it.",
    ],
    notIncluded: ['Entrance fees (Petra 50 JD, Wadi Rum 7 JD — or Jordan Pass)', 'Jeep tour in Wadi Rum ($30/person, optional)', 'Bubble tent upgrade ($95/person, optional)', 'Dead Sea private beach with lunch ($45/person, optional)', 'Lunches and drinks', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'Is this too rushed compared to the 2-day tour without Aqaba?',
        a: 'It is fuller, but it works because Aqaba is only an hour from Wadi Rum. You trade some Dead Sea time for a Red Sea swim; travelers who want maximum variety love it, while those who prefer slow mornings pick the version without Aqaba.',
      },
      {
        q: 'Can we snorkel or dive in Aqaba?',
        a: 'Yes — Aqaba sits on some of the northern Red Sea\'s best coral. A couple of hours allows beach snorkeling; if you want a boat trip or an intro dive, tell us in advance and we arrange it.',
      },
      {
        q: 'What accommodation is included in Wadi Rum?',
        a: 'One night in a regular private tent at a Bedouin camp with proper beds, dinner and breakfast is included. Bubble-tent upgrades with panoramic domes are available for $95 per person.',
      },
      {
        q: 'Where can the tour end?',
        a: 'Amman, the Dead Sea resorts, Madaba or the airport — or even Aqaba itself if you prefer to stay on the Red Sea and skip the return leg. The price stays the same for standard drop-offs.',
      },
      {
        q: 'Do we need the Jordan Pass for this tour?',
        a: 'It is highly recommended — the Jordan Pass covers Petra and Wadi Rum entries plus your tourist visa, and it pays for itself on this itinerary alone.',
      },
    ],
    relatedTours: ['petra-wadi-rum-2day', 'kings-road-3day', 'complete-jordan-4day'],
  },
  {
    tourId: 'kings-road-3day',
    slug: 'kings-road-3-day-tour',
    seoTitle: "Kings Road 3-Day Private Tour — Madaba, Kerak, Shobak, Petra & Wadi Rum",
    metaDescription:
      "Travel the ancient King's Highway: Madaba, Kerak and Shobak castles, Petra, a Wadi Rum night and the Dead Sea — 3 days, private driver. From $500.",
    h1: 'Kings Road 3-Day Tour',
    durationLabel: '3 days / 2 nights',
    priceLabel: 'From $500 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'Multi-Day',
    longDescription: [
      "The King's Highway is one of the oldest continuously used roads on Earth — Nabataean caravans, Roman legions and Crusader knights all marched it — and this three-day private tour follows it south the way it was meant to be traveled: slowly, with stops. Day one leaves Amman for Madaba and its 6th-century mosaic map of the Holy Land, then winds along the canyon rim of Wadi Mujib — Jordan's Grand Canyon — to Kerak, the mightiest Crusader castle in the Levant, and on to Shobak, Saladin's conquest perched on its lonely hill. The night is spent in Wadi Musa, at the gates of Petra.",
      "Day two belongs entirely to the Rose-Red City: the Siq, the Treasury, the Royal Tombs, the Theatre, and time for the 800-step climb to the Monastery. In the evening we continue into Wadi Rum for a Bedouin camp dinner and a night under the desert stars. Day three starts with sunrise and the optional 4x4 jeep safari through Lawrence Spring and the red dunes, then turns north along the Dead Sea Highway for a float at the lowest point on Earth before drop-off in Amman. Compared to the Desert Highway route, the Kings Road adds castles, canyons and a thousand years of history — for travelers who want the journey to matter as much as the destinations.",
    ],
    notIncluded: ['Entrance fees (Petra 50 JD, Kerak 2 JD, Shobak 1 JD, Wadi Rum 7 JD — or Jordan Pass)', 'Accommodation (Regular Tent $45/person, Bubble Tent $95/person, optional)', 'Jeep tour in Wadi Rum ($30/person, optional)', 'Dead Sea private beach with lunch ($45/person, optional)', 'Meals and drinks', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'How is this different from the Best of Jordan 3-day tour?',
        a: 'Both include Petra, Wadi Rum and the Dead Sea. This route heads south along the historic Kings Road with Madaba and the Kerak and Shobak castles; the Best of Jordan goes north first to Roman Jerash. Castle lovers pick this one.',
      },
      {
        q: 'Is accommodation included in the price?',
        a: 'The price covers your private car and professional driver for all three days. Accommodation is quoted separately so you control the category — from a $45 regular desert tent to a $95 bubble dome, plus your choice of Petra hotels.',
      },
      {
        q: 'Are Kerak and Shobak castles worth the stops?',
        a: 'Absolutely — Kerak is a vast Crusader city-fortress with underground galleries to explore, and Shobak\'s lonely hilltop setting is hauntingly photogenic. Together they add about 2.5 hours to day one.',
      },
      {
        q: 'How strenuous is this itinerary?',
        a: 'Moderate. Petra involves 8–10 km of walking if you include the Monastery, and the castles have stairs and uneven ground. The private format means you can always shorten any visit.',
      },
      {
        q: 'Can we start or end in Aqaba instead of Amman?',
        a: 'Yes — the route adapts easily to an Aqaba start or finish, which suits travelers connecting to Red Sea diving or Israel/Egypt crossings. The price stays the same.',
      },
    ],
    relatedTours: ['classical-jordan-3day', 'complete-jordan-4day', 'petra-wadi-rum-2day'],
  },
  {
    tourId: 'complete-jordan-4day',
    slug: 'complete-jordan-4-day-tour',
    seoTitle: 'Complete Jordan 4-Day Private Tour — Amman, Jerash, Petra, Wadi Rum & More',
    metaDescription:
      'Everything in one itinerary: Amman, Jerash, Ajloun, Madaba, Kerak, Shobak, Petra, Wadi Rum, the Dead Sea and Aqaba — 4 days, private driver. From $600.',
    h1: 'Complete Jordan Experience — 4 Days',
    durationLabel: '4 days / 3 nights',
    priceLabel: 'From $600 (1st guest, 2nd guest 20% off)',
    tourType: 'Private Tour',
    categoryLabel: 'Multi-Day',
    longDescription: [
      "If you have four days and want to see it all, this is the itinerary — every major site in Jordan, in the right order, with a private driver handling the logistics. Day one covers the north: Amman's Blue Mosque, Citadel and Roman Theatre in the morning, then Roman Jerash — the best-preserved provincial city outside Italy — and Ajloun Castle in the green hills beyond. Day two turns south along the ancient King's Highway: Madaba's Byzantine mosaic map, the Crusader stronghold of Kerak, Saladin-conquered Shobak, and arrival at Petra by evening.",
      "Day three is Petra at full depth — the Siq, the Treasury, the Royal Tombs and the Monastery climb — before continuing into Wadi Rum for a Bedouin camp night with a zarb dinner and impossible stars. The final day opens with a desert sunrise and the optional jeep safari, then delivers the water finale: a swim in the Red Sea at Aqaba and a float in the Dead Sea on the drive north, arriving back in Amman by evening. Ten destinations, three seas' worth of scenery, zero logistics on your plate. Accommodation categories, camp upgrades and an optional licensed guide are all tailored to your group — message us on WhatsApp and we build your exact quote.",
    ],
    notIncluded: ['Entrance fees (Petra 50 JD, Jerash 10 JD, Wadi Rum 7 JD and others — or Jordan Pass)', 'Accommodation (Regular Tent $45/person, Bubble Tent $95/person, optional)', 'Jeep tour in Wadi Rum ($30/person, optional)', 'Dead Sea private beach with lunch ($45/person, optional)', 'Optional guide (under 8 guests): 120 JD — for 8 or more guests, a guide is mandatory', 'Meals and drinks', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'Is four days really enough for all of this?',
        a: 'Yes — Jordan is compact and the itinerary is sequenced to minimize backtracking. You get a full day inside Petra and an overnight in Wadi Rum, which are the two places that punish rushed visits.',
      },
      {
        q: 'What accommodation should we expect?',
        a: 'Night one in Amman or Jerash area, night two in a Petra hotel, night three at a Wadi Rum camp. Categories range from comfortable 3-star to luxury and bubble tents — we quote based on your preference.',
      },
      {
        q: 'Do we need a licensed guide in addition to the driver?',
        a: 'Your professional driver handles the route and local knowledge throughout. A licensed site guide is optional (120 JD) for groups under 8 and mandatory for 8 or more guests — many guests add one just for the Petra day.',
      },
      {
        q: 'How does pricing work for groups?',
        a: 'The listed price covers the 1st guest, with 20% off for the 2nd. For 3rd and 4th guests, message us on WhatsApp for a group quote — per-person rates improve significantly with group size.',
      },
      {
        q: 'Can the itinerary be customized?',
        a: 'Completely — drop Aqaba for more Dead Sea time, add a Dana or Little Petra stop, extend to 5 days, or start from the airport on arrival. It is a private tour; the plan is yours.',
      },
    ],
    relatedTours: ['classical-jordan-3day', 'kings-road-3day', 'petra-wadi-rum-aqaba-2day'],
  },
];

export function getTourDetailBySlug(slug: string): TourDetail | undefined {
  return tourDetails.find((t) => t.slug === slug);
}

export function getTourDetailByTourId(tourId: string): TourDetail | undefined {
  return tourDetails.find((t) => t.tourId === tourId);
}
