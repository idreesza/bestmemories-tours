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
    tourId: 'petra-full-day',
    slug: 'petra-full-day-tour',
    seoTitle: 'Petra Full Day Private Tour with Local Guide | Best Memories',
    metaDescription:
      "Explore Petra's Treasury, Monastery and ancient city on a private full-day tour with a licensed Jordanian guide. From $75 per person. Book by WhatsApp.",
    h1: 'Petra Full Day Private Tour',
    durationLabel: '10 hours',
    priceLabel: 'From $75 per person',
    tourType: 'Private Tour',
    categoryLabel: 'Historical, UNESCO',
    longDescription: [
      'Petra deserves a full day — and this private tour gives it exactly that. We collect you from your hotel in Amman or the Dead Sea in the early morning and drive south along the scenic Desert Highway, arriving at the gates of the Rose-Red City before the crowds build. Your licensed guide leads you through the winding Siq, a narrow canyon whose sandstone walls suddenly part to reveal the Treasury (Al-Khazneh), the most photographed facade in the Middle East.',
      "From there the ancient Nabataean city keeps unfolding: the Street of Facades, the Royal Tombs, the Roman-era Theatre carved into living rock, and the Great Temple. Those with energy can climb the 800 steps to the Monastery (Ad-Deir) — bigger than the Treasury and far quieter — or up to the High Place of Sacrifice for sweeping views over the whole valley. Your guide adjusts the pace and route to your interests, shares the history behind every carved doorway, and knows exactly where to stop for photos. Lunch at a local restaurant inside or beside the site is included, and by evening you're back at your hotel with the highlight of Jordan behind you.",
    ],
    notIncluded: ['Personal expenses & souvenirs', 'Horse or donkey rides inside Petra', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'How much walking is involved in the Petra full day tour?',
        a: 'Expect 6–10 km of walking on mostly flat, sandy or stone paths. The walk from the entrance to the Treasury is about 2 km. Optional climbs like the Monastery (800 steps) can be skipped — your private guide adapts the route to your fitness level.',
      },
      {
        q: 'Is the Petra entrance fee included in the price?',
        a: 'Yes. The tour price includes the Petra entrance fee, your private licensed guide, lunch, and hotel pickup and drop-off in an air-conditioned vehicle. If you hold a Jordan Pass, we adjust the price accordingly.',
      },
      {
        q: 'What should I wear and bring to Petra?',
        a: 'Comfortable walking shoes, sun protection (hat, sunscreen), and at least 1.5 liters of water per person. In winter bring a warm layer — mornings in the Siq are cold. Modest, breathable clothing is best year-round.',
      },
      {
        q: 'Can we start the tour from the Dead Sea or Aqaba instead of Amman?',
        a: 'Absolutely. We pick up from any hotel in Amman, the Dead Sea, Aqaba, Madaba, or even the border crossings. Just tell us your location on WhatsApp and we adjust the departure time.',
      },
      {
        q: 'Is Petra suitable for children and older travelers?',
        a: 'Yes — as a private tour, the pace is entirely yours. Families with children and travelers in their 70s and 80s join us regularly. Horse carts and golf carts are available inside the site for an extra fee if walking becomes tiring.',
      },
    ],
    relatedTours: ['petra-wadi-rum-2day', 'classical-jordan-3day', 'wadi-rum-desert'],
  },
  {
    tourId: 'wadi-rum-desert',
    slug: 'wadi-rum-desert-experience',
    seoTitle: 'Wadi Rum Desert Experience — Private Jeep Safari & Camel Ride | Best Memories',
    metaDescription:
      'Private 4x4 jeep safari, camel ride, Lawrence Spring and sunset in Wadi Rum. Licensed local guide. From $85 per person. WhatsApp booking in minutes.',
    h1: 'Wadi Rum Desert Experience',
    durationLabel: '10 hours',
    priceLabel: 'From $85 per person',
    tourType: 'Private Tour',
    categoryLabel: 'Adventure, Desert',
    longDescription: [
      "Wadi Rum is unlike anywhere else on Earth — a protected desert of towering sandstone mountains, red dunes and silence so complete you can hear your own heartbeat. On this private full-day experience we drive you from your hotel to the Wadi Rum Visitor Centre, where your Bedouin driver and 4x4 jeep are waiting. The safari route covers the valley's greatest landmarks: Lawrence Spring, the red sand dunes, Khazali Canyon with its ancient Thamudic inscriptions, the Little Bridge rock arch, and the sweeping viewpoints where Lawrence of Arabia and The Martian were filmed.",
      "Along the way you'll stop at a Bedouin tent for sweet sage tea, try an optional camel ride across the open desert, and enjoy a traditional lunch cooked over fire. As the afternoon light softens, we position you at one of the best sunset spots in the protected area — watching the sandstone cliffs turn from orange to deep crimson is a memory that stays with every guest. After sunset we drive you back to your hotel in Aqaba, Petra or Amman. Prefer to sleep under the stars? Ask us about upgrading to an overnight desert camp.",
    ],
    notIncluded: ['Overnight camp stay (available as upgrade)', 'Camel ride (optional, ~$15)', 'Personal expenses', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'How long is the jeep safari inside Wadi Rum?',
        a: 'The standard safari is 4–5 hours inside the protected area, covering all major sites. Because the tour is private, we can extend or shorten it — some guests prefer a slower pace with longer stops for photography.',
      },
      {
        q: 'Is the camel ride included?',
        a: 'The camel ride is optional and paid locally (around $15 for a short ride). Many guests combine a 30-minute camel trek with the jeep safari for the full desert experience.',
      },
      {
        q: 'Can we combine Wadi Rum with Petra in one day?',
        a: "It's possible but very rushed. We strongly recommend our Petra & Wadi Rum 2-Day Tour, which gives Petra a full day and includes a night at a Wadi Rum desert camp.",
      },
      {
        q: 'What is the best time of day for photos in Wadi Rum?',
        a: 'Late afternoon and sunset deliver the richest colors, which is why our safari is timed to end at a sunset viewpoint. Early morning light is also beautiful if you stay overnight.',
      },
      {
        q: 'Is Wadi Rum suitable for young children?',
        a: 'Yes. The jeep safari is gentle, distances between stops are short, and Bedouin hosts adore children. Bring hats and sunscreen — shade is limited in the desert.',
      },
    ],
    relatedTours: ['petra-wadi-rum-2day', 'petra-full-day', 'aqaba-red-sea'],
  },
  {
    tourId: 'petra-wadi-rum-2day',
    slug: 'petra-wadi-rum-2-day-tour',
    seoTitle: 'Petra & Wadi Rum 2-Day Private Tour | Best Memories Jordan',
    metaDescription:
      'Combine Petra and Wadi Rum in one 2-day private adventure. Full day at Petra, overnight desert camp, 4x4 safari. From $180 per person. WhatsApp to book.',
    h1: 'Petra & Wadi Rum 2-Day Tour',
    durationLabel: '2 days / 1 night',
    priceLabel: 'From $180 per person',
    tourType: 'Private Tour',
    categoryLabel: 'Multi-Day',
    longDescription: [
      "Jordan's two most iconic destinations deserve more than a rushed day trip — this two-day private tour gives each of them the time they deserve. Day one is all about Petra. After early hotel pickup we drive south to the Rose-Red City, where your licensed guide walks you through the Siq to the Treasury and onward through the Royal Tombs, the Theatre and the Colonnaded Street. With a full day on site, you can climb to the Monastery or the High Place of Sacrifice without watching the clock. In the late afternoon we drive one hour south to Wadi Rum, where your Bedouin camp awaits with dinner cooked in a traditional zarb earth oven.",
      'After a night under some of the clearest starry skies on the planet, day two begins with sunrise over the desert and a Bedouin breakfast. Your 4x4 jeep safari then covers the best of Wadi Rum — Lawrence Spring, Khazali Canyon, the red dunes and natural rock bridges — before we drive you back to Amman, the Dead Sea or Aqaba. Camp categories range from authentic Bedouin tents to luxury bubble domes; tell us your style and budget on WhatsApp and we tailor the itinerary to you.',
    ],
    notIncluded: ['Drinks at the camp', 'Camel ride (optional)', 'Luxury camp upgrade (available)', 'Travel insurance', 'Gratuities (optional)'],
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
    relatedTours: ['classical-jordan-3day', 'petra-full-day', 'wadi-rum-desert'],
  },
  {
    tourId: 'classical-jordan-3day',
    slug: 'classical-jordan-3-day-tour',
    seoTitle: 'Classical Jordan 3-Day Private Tour — Amman, Petra & Wadi Rum | Best Memories',
    metaDescription:
      'The best of Jordan in 3 days: Amman city tour, full day Petra, overnight Wadi Rum desert camp. Private guide. From $280 per person. Book on WhatsApp.',
    h1: 'Classical Jordan 3-Day Tour',
    durationLabel: '3 days / 2 nights',
    priceLabel: 'From $280 per person',
    tourType: 'Private Tour',
    categoryLabel: 'Multi-Day',
    longDescription: [
      "If you have three days in Jordan, this is the itinerary we recommend to almost everyone. Day one explores the north: the remarkably preserved Roman city of Jerash — colonnaded streets, temples and theatres often called the Pompeii of the East — followed by Amman's Citadel, Roman Theatre and the downtown souks, ending with dinner on Rainbow Street. Day two heads south along the ancient King's Highway to Petra for a full day inside the Rose-Red City with your licensed guide: the Siq, the Treasury, the Royal Tombs, and time for the Monastery climb.",
      'In the evening we continue to Wadi Rum, where a Bedouin camp, zarb dinner and a sky full of stars await. Day three opens with sunrise over the desert and a 4x4 jeep safari through Lawrence Spring, Khazali Canyon and the red dunes. On the drive back north we stop at the Dead Sea for a float at the lowest point on Earth — the perfect finale before drop-off at your Amman hotel or the airport. Two nights of accommodation, all entrance fees, transport and guiding are included; the exact hotel and camp category is tailored to your budget.',
    ],
    notIncluded: ['Lunches and drinks', 'Dead Sea resort day-pass (optional stop)', 'Travel insurance', 'Gratuities (optional)'],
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
    relatedTours: ['petra-wadi-rum-2day', 'jerash-amman', 'dead-sea-baptism'],
  },
  {
    tourId: 'dead-sea-baptism',
    slug: 'dead-sea-baptism-site-tour',
    seoTitle: 'Dead Sea & Baptism Site Private Day Tour | Best Memories Jordan',
    metaDescription:
      'Float in the Dead Sea, enjoy a mud bath, and visit Bethany Beyond the Jordan — the Baptism Site of Jesus. Private guide. From $60 per person.',
    h1: 'Dead Sea & Baptism Site Tour',
    durationLabel: '8 hours',
    priceLabel: 'From $60 per person',
    tourType: 'Private Tour',
    categoryLabel: 'Wellness, Religious',
    longDescription: [
      'Two of the Jordan Valley\'s most extraordinary places sit just twenty minutes apart — and this private day tour combines them perfectly. We start at Bethany Beyond the Jordan, the UNESCO World Heritage Site where John the Baptist baptized Jesus. Your guide walks you through the archaeological remains of Byzantine churches, baptism pools and hermit caves down to the reed-lined banks of the Jordan River itself, one of the most moving experiences in the Holy Land regardless of your faith.',
      "From there we descend to the lowest point on Earth: the Dead Sea, 430 meters below sea level. At a private beach resort you'll float effortlessly on water nearly ten times saltier than the ocean — an experience impossible anywhere else — then cover yourself in the famous mineral-rich black mud that spas around the world import at great expense. Showers, pools, towels and changing rooms are all available at the resort, and there is time for lunch overlooking the water. By late afternoon we return you to your hotel in Amman, relaxed, salt-scrubbed and glowing. Bring a swimsuit, water shoes and a sense of wonder.",
    ],
    notIncluded: ['Lunch at the resort', 'Spa treatments (optional)', 'Personal expenses', 'Gratuities (optional)'],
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
    relatedTours: ['biblical-jordan', 'madaba-nebo', 'classical-jordan-3day'],
  },
  {
    tourId: 'jerash-amman',
    slug: 'jerash-amman-city-tour',
    seoTitle: 'Jerash & Amman City Private Day Tour | Best Memories Jordan',
    metaDescription:
      "Explore the Roman ruins of Jerash and Amman's Citadel, Roman Theatre and souks with a private licensed guide. From $55 per person. WhatsApp booking.",
    h1: 'Jerash & Amman City Tour',
    durationLabel: '8 hours',
    priceLabel: 'From $55 per person',
    tourType: 'Private Tour',
    categoryLabel: 'Historical, Roman',
    longDescription: [
      "Northern Jordan holds one of the ancient world's great surprises: Jerash, the best-preserved Roman provincial city outside Italy. This private day tour begins there in the morning, when the light is soft and the crowds are thin. Your guide leads you under Hadrian's Arch and into a city frozen in the 2nd century — the immense Oval Plaza ringed by Ionic columns, the mile-long Cardo Maximus still rutted by Roman chariot wheels, the Temple of Artemis, and the South Theatre, where the acoustics are so perfect a whisper carries to the top row.",
      "After lunch we return to Amman for the capital's highlights. The Citadel crowns the city's highest hill with the Temple of Hercules and Umayyad Palace, overlooking a sea of white houses spread across nineteen hills. Below, the 6,000-seat Roman Theatre anchors the old downtown, where we walk through the gold souk and spice market and taste Jordan's most famous street food — hot knafeh from Habibah, a local institution since 1951. The day blends two millennia of history with the everyday energy of the modern Middle East, all at your own pace with your own guide and driver.",
    ],
    notIncluded: ['Lunch', 'Personal shopping in the souks', 'Travel insurance', 'Gratuities (optional)'],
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
    relatedTours: ['ajloun-castle', 'classical-jordan-3day', 'madaba-nebo'],
  },
  {
    tourId: 'madaba-nebo',
    slug: 'madaba-mount-nebo-tour',
    seoTitle: 'Madaba Mosaic Map & Mount Nebo Private Half-Day Tour | Best Memories',
    metaDescription:
      "Visit Madaba's 6th-century mosaic map and Moses' viewpoint at Mount Nebo with a private guide. Half-day tour from $40 per person. Book by WhatsApp.",
    h1: 'Madaba & Mount Nebo Tour',
    durationLabel: '5 hours',
    priceLabel: 'From $40 per person',
    tourType: 'Private Tour',
    categoryLabel: 'Religious, Historical',
    longDescription: [
      'Half an hour southwest of Amman lie two of the most significant sites in the Christian world — and this private half-day tour covers both without rushing. In Madaba, the City of Mosaics, your guide takes you into the Greek Orthodox Church of St. George to see the famous 6th-century Madaba Map: two million tesserae forming the oldest surviving map of the Holy Land, with Jerusalem, the Dead Sea and the Jordan River all clearly labeled in Byzantine Greek. We also visit a working mosaic workshop where artisans keep the 1,500-year-old craft alive.',
      "From Madaba it's a ten-minute drive to Mount Nebo, the windswept summit where, according to the Bible, Moses looked out over the Promised Land he would never enter. On a clear day the view sweeps across the Jordan Valley to the Dead Sea, Jericho and even the towers of Jerusalem. The modern Memorial Church of Moses shelters some of Jordan's finest Byzantine floor mosaics, and the iconic Brazen Serpent sculpture marks the summit. The tour works beautifully as a first-day introduction to Jordan or combined with a Dead Sea afternoon — ask us and we'll tailor it.",
    ],
    notIncluded: ['Lunch', 'Mosaic workshop purchases (optional)', 'Travel insurance', 'Gratuities (optional)'],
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
    relatedTours: ['dead-sea-baptism', 'biblical-jordan', 'jerash-amman'],
  },
  {
    tourId: 'aqaba-red-sea',
    slug: 'aqaba-red-sea-adventure',
    seoTitle: 'Aqaba & Red Sea Private Day Tour — Snorkeling & City Tour | Best Memories',
    metaDescription:
      'Snorkel the Red Sea coral reefs, tour Aqaba Fort and the souk, optional sunset boat trip. Private guide. From $95 per person. WhatsApp to book.',
    h1: 'Aqaba & Red Sea Adventure',
    durationLabel: '10 hours',
    priceLabel: 'From $95 per person',
    tourType: 'Private Tour',
    categoryLabel: 'Adventure, Beach',
    longDescription: [
      "Jordan's 27 kilometers of Red Sea coastline pack in some of the healthiest coral reefs in the world — and Aqaba is the sunny, laid-back city that guards them. This private day tour brings you from Amman, Petra or Wadi Rum to the coast, where the adventure starts in the water: snorkeling over the Japanese Garden and Cedar Pride reef sites, home to lionfish, sea turtles, and coral gardens in every color. Equipment is included, and beginners get patient guidance; certified divers can swap snorkeling for a two-tank dive with our partner center.",
      "Back on land, your guide shows you Aqaba's other side: the 14th-century Mamluk Fort where the Arab Revolt raised its flag in 1917, the archaeological remains of Ayla — the early Islamic port city — and the buzzing souk, where the scent of cardamom coffee and grilled seafood fills the evening air. We finish with fresh catch at a waterfront restaurant, and there is an optional sunset cruise on a glass-bottom boat if the sea is calm. Warm winters make Aqaba a year-round destination; combine it with Wadi Rum for the perfect south-Jordan pairing.",
    ],
    notIncluded: ['Scuba diving upgrade (optional)', 'Sunset boat trip (optional)', 'Seafood lunch', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'Is snorkeling equipment included?',
        a: 'Yes — mask, snorkel, fins and a guided reef session are included. Wetsuits are available in winter months when the water is cooler.',
      },
      {
        q: 'Can beginners or non-swimmers join the snorkeling?',
        a: 'Yes. Life vests are provided, the entry is from a calm beach, and your guide stays with you. Non-swimmers can enjoy the reef from a glass-bottom boat instead.',
      },
      {
        q: 'When is the best season for the Red Sea in Aqaba?',
        a: 'Aqaba is warm year-round. Water temperature ranges from 21°C in winter to 27°C in summer, with the best visibility typically from spring to autumn.',
      },
      {
        q: 'Can this tour start from Wadi Rum or Petra?',
        a: 'Yes — Aqaba is just one hour from Wadi Rum and two from Petra, so it pairs perfectly as the final day of a southern Jordan itinerary.',
      },
      {
        q: 'Is scuba diving available instead of snorkeling?',
        a: 'Yes. We partner with licensed PADI dive centers in Aqaba for intro dives and certified two-tank dives — mention it when booking and we arrange everything.',
      },
    ],
    relatedTours: ['wadi-rum-desert', 'petra-wadi-rum-2day', 'wadi-mujib'],
  },
  {
    tourId: 'dana-biosphere',
    slug: 'dana-biosphere-reserve-tour',
    seoTitle: 'Dana Biosphere Reserve Private Hiking Tour | Best Memories Jordan',
    metaDescription:
      "Hike Jordan's largest nature reserve, spot wildlife, enjoy canyon views, and meet Bedouin families. Private guide. From $65 per person. Book by WhatsApp.",
    h1: 'Dana Biosphere Reserve Tour',
    durationLabel: '9 hours',
    priceLabel: 'From $65 per person',
    tourType: 'Private Tour',
    categoryLabel: 'Nature, Hiking',
    longDescription: [
      "Dana is Jordan's wild heart — 320 square kilometers of plunging canyons, sandstone domes and terraced mountainsides that drop from 1,500 meters above sea level to below zero at Wadi Araba. This private day tour starts in the 500-year-old stone village of Dana itself, perched on the canyon rim, where time seems to have paused somewhere in the Ottoman era. From the village terrace the view down Wadi Dana is one of the great panoramas of the Middle East.",
      "With your certified nature guide you'll hike one of the reserve's classic trails — the Wadi Dana rim walk or the White Dome trail, depending on season and fitness — through terrain that shifts from Mediterranean oak and juniper to desert scrub in a single afternoon. Dana shelters over 800 plant species and rare wildlife including the Nubian ibex, sand cat and Syrian wolf; bring binoculars for the raptors riding the canyon thermals. A picnic lunch is included, and the day ends with sweet tea shared with a local Bedouin family, whose flocks have grazed these mountains for generations. Dana pairs naturally with Petra, just an hour further south — many guests visit en route.",
    ],
    notIncluded: ['Overnight stay in Dana Guesthouse (optional)', 'Personal hiking gear', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'How difficult are the hiking trails in Dana?',
        a: 'We choose the trail to match you. The village rim walk is easy and mostly level; the White Dome trail is moderate (3–4 hours); the full Wadi Dana descent is a demanding 14 km. All levels are welcome on this private tour.',
      },
      {
        q: 'What wildlife can we expect to see?',
        a: 'Ibex sightings are common on the cliffs in the early morning, along with foxes, hyrax and a remarkable variety of birds — Dana is one of the best birdwatching sites in the Middle East. Larger predators are elusive.',
      },
      {
        q: 'What should I bring for the Dana hike?',
        a: 'Sturdy walking shoes, layered clothing (the rim is cool, the canyon warm), 2 liters of water, sun protection and a camera. Hiking poles help on the steeper trails.',
      },
      {
        q: 'Can we stay overnight in Dana village?',
        a: 'Yes — the Dana Guesthouse and several eco-lodges offer rooms with legendary canyon views. We happily turn the day trip into a two-day nature escape.',
      },
      {
        q: 'Is the reserve entrance fee included?',
        a: 'Yes, the Royal Society for the Conservation of Nature (RSCN) entrance fee, certified guide, picnic lunch and private transport are all included.',
      },
    ],
    relatedTours: ['wadi-mujib', 'petra-full-day', 'ajloun-castle'],
  },
  {
    tourId: 'ajloun-castle',
    slug: 'ajloun-castle-forest-tour',
    seoTitle: 'Ajloun Castle & Forest Reserve Private Half-Day Tour | Best Memories',
    metaDescription:
      "Visit Saladin's 12th-century castle and walk the Ajloun Forest Reserve with a private guide. Half-day from $45 per person. WhatsApp booking.",
    h1: 'Ajloun Castle & Forest Tour',
    durationLabel: '5 hours',
    priceLabel: 'From $45 per person',
    tourType: 'Private Tour',
    categoryLabel: 'Historical, Nature',
    longDescription: [
      "Most visitors are surprised to find that northern Jordan is green — genuinely, deeply green, with hillsides of oak, carob and wild pistachio rolling toward the Jordan Valley. Crowning one of those hills stands Ajloun Castle (Qal'at Ar-Rabad), built in 1184 by Izz ad-Din Usama, a general of Saladin, to guard the iron mines and block Crusader expansion. Your guide leads you across the drawbridge and through a labyrinth of vaulted halls, arrow slits and spiral stairs to the tower roof, where the view stretches across the valley — on clear days as far as the Sea of Galilee.",
      'After the castle we drive fifteen minutes to the Ajloun Forest Reserve, a protected pocket of Mediterranean woodland managed by the RSCN. An easy guided walk follows shaded trails past strawberry trees and orchid meadows, with stops at the local soap house and biscuit house, where village women run thriving cooperatives — your purchases directly support forest conservation. The half-day format leaves your afternoon free, or we can combine Ajloun with Jerash for the complete northern Jordan day. Spring visits are especially beautiful, when the hillsides bloom with black iris and wild cyclamen.',
    ],
    notIncluded: ['Lunch (local restaurant stop optional)', 'Soap house purchases', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'Can Ajloun be combined with Jerash in one day?',
        a: 'Yes — they are 30 minutes apart and together make our classic northern Jordan full-day tour. Ask on WhatsApp for the combined price.',
      },
      {
        q: 'How strenuous is the forest walk?',
        a: 'Gentle. The standard trail is 2 km on a well-marked path with modest slopes, suitable for children and casual walkers. Longer trails are available on request.',
      },
      {
        q: 'When is the best season to visit Ajloun?',
        a: 'March to May is spectacular, with wildflowers carpeting the reserve. Autumn is golden and mild; even summer stays pleasant thanks to the altitude.',
      },
      {
        q: 'Is the castle accessible for visitors with limited mobility?',
        a: 'The castle interior involves stairs and uneven stone floors. The courtyard and lower halls are reachable with care; the tower roof requires climbing.',
      },
      {
        q: 'Are entrance fees included?',
        a: 'Yes — Ajloun Castle, the Forest Reserve entrance, private guide and transport with hotel pickup are all included in the price.',
      },
    ],
    relatedTours: ['jerash-amman', 'dana-biosphere', 'classical-jordan-3day'],
  },
  {
    tourId: 'biblical-jordan',
    slug: 'religious-biblical-jordan-tour',
    seoTitle: 'Biblical Jordan Private Day Tour — Baptism Site, Mount Nebo & Madaba | Best Memories',
    metaDescription:
      'A spiritual journey through biblical Jordan: Baptism Site, Mount Nebo, Madaba, Machaerus and Umm Qais. Private guide. From $70 per person.',
    h1: 'Religious & Biblical Jordan Tour',
    durationLabel: '9 hours',
    priceLabel: 'From $70 per person',
    tourType: 'Private Tour',
    categoryLabel: 'Religious',
    longDescription: [
      'Jordan is the other half of the Holy Land. East of the river lie the places where Moses saw the Promised Land, where John baptized Jesus, and where some of Christianity\'s earliest communities left their mosaics in the floors of Byzantine churches. This private day tour, led by a guide specialized in biblical history, connects those places into one moving journey. We begin at Bethany Beyond the Jordan — the UNESCO-listed Baptism Site — walking among excavated churches and baptism pools to the banks of the Jordan River itself.',
      "From the river we climb to Mount Nebo, where Moses gazed across the valley toward Jericho and Jerusalem; the summit church shelters exquisite 6th-century mosaics, and the view remains as described in Deuteronomy. In Madaba we stand over the famous mosaic map of the Holy Land, then continue — depending on your interests and time — to Machaerus, the lonely hilltop fortress where John the Baptist was imprisoned by Herod Antipas, or north to Umm Qais (biblical Gadara), where the Miracle of the Swine took place overlooking the Sea of Galilee. Pilgrims, history lovers and the simply curious all find this the most meaningful day they spend in Jordan.",
    ],
    notIncluded: ['Lunch', 'Baptism ceremony arrangement (on request)', 'Travel insurance', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'Do we visit all five sites in one day?',
        a: 'The core day covers the Baptism Site, Mount Nebo and Madaba comfortably. Machaerus or Umm Qais can each be added, but visiting all five in one day is rushed — we recommend choosing one, or splitting into two days.',
      },
      {
        q: 'Are your guides knowledgeable in biblical history?',
        a: 'Yes — this tour is led by guides specialized in the biblical and Byzantine history of Jordan, comfortable with both scripture references and the archaeology behind them.',
      },
      {
        q: 'Can a baptism or renewal ceremony be arranged at the Jordan River?',
        a: 'Yes, with advance notice we coordinate with the site authorities for baptisms or vow renewals at the designated river access point.',
      },
      {
        q: 'Is this tour appropriate for non-religious travelers?',
        a: 'Absolutely. The sites are archaeologically and historically extraordinary in their own right, and the landscapes — especially from Mount Nebo and Machaerus — are stunning.',
      },
      {
        q: 'What is the dress code at the religious sites?',
        a: 'Modest dress is appreciated: shoulders and knees covered at churches and the Baptism Site. Bring a hat and water — several sites involve short walks in open sun.',
      },
    ],
    relatedTours: ['dead-sea-baptism', 'madaba-nebo', 'jerash-amman'],
  },
  {
    tourId: 'wadi-mujib',
    slug: 'wadi-mujib-siq-trail-tour',
    seoTitle: 'Wadi Mujib Siq Trail Private Hiking Tour | Best Memories Jordan',
    metaDescription:
      'Wade through the dramatic Wadi Mujib canyon, climb waterfalls, swim natural pools — the Grand Canyon of Jordan. From $50 per person. Book by WhatsApp.',
    h1: 'Wadi Mujib Siq Trail Tour',
    durationLabel: '4 hours',
    priceLabel: 'From $50 per person',
    tourType: 'Private Tour',
    categoryLabel: 'Adventure, Hiking',
    longDescription: [
      "The Mujib Siq Trail is the most exhilarating few hours you can spend in Jordan. From the visitor center on the Dead Sea highway — already 410 meters below sea level, making Mujib the lowest nature reserve on Earth — you wade straight into the river between sandstone walls that rise a sheer kilometer overhead. The canyon narrows, the water deepens, and soon you are pulling yourself up rope-assisted cascades and sliding down natural water chutes polished smooth by millennia of flow.",
      "The trail culminates at a thundering waterfall deep inside the siq, where the walls glow amber in the filtered light and the pool below is perfect for a triumphant swim. The route back down is half hike, half water-slide — most guests arrive laughing and completely soaked. Life jackets are provided and mandatory; no technical skill is needed, just reasonable fitness and a sense of adventure. The trail runs April to October (closed in winter due to flash-flood risk) and pairs beautifully with a restorative float in the Dead Sea afterwards, ten minutes up the road. This is the adventure everyone talks about at dinner.",
    ],
    notIncluded: ['Water shoes (rentable at visitor center)', 'Dry bag for phone/camera', 'Lunch', 'Gratuities (optional)'],
    faqs: [
      {
        q: 'Do I need to be a strong swimmer for the Siq Trail?',
        a: 'No — life jackets are mandatory and provided, and most of the trail is wading rather than swimming. You should be comfortable in moving water and able to climb short rope-assisted sections.',
      },
      {
        q: 'When is the Wadi Mujib Siq Trail open?',
        a: 'Typically April 1 to October 31. The reserve closes the trail in winter and whenever rain threatens, due to flash-flood danger. We always confirm conditions before departure.',
      },
      {
        q: 'What is the minimum age for the trail?',
        a: 'The reserve requires participants to be 18 or older for the Siq Trail. Families with teens under 18 can enjoy alternative dry trails in the reserve — ask us for options.',
      },
      {
        q: 'What should I wear and bring?',
        a: 'Quick-dry clothes you can swim in, water shoes with good grip (rentals available), a waterproof bag for valuables, and a towel and dry change of clothes for afterwards.',
      },
      {
        q: 'Can we combine Wadi Mujib with the Dead Sea on the same day?',
        a: 'Perfectly — the trail takes 2–3 hours, leaving the afternoon free for a float and mud bath at a Dead Sea resort ten minutes away. It is our favorite adventure-plus-relaxation combination.',
      },
    ],
    relatedTours: ['dead-sea-baptism', 'dana-biosphere', 'aqaba-red-sea'],
  },
];

export function getTourDetailBySlug(slug: string): TourDetail | undefined {
  return tourDetails.find((t) => t.slug === slug);
}

export function getTourDetailByTourId(tourId: string): TourDetail | undefined {
  return tourDetails.find((t) => t.tourId === tourId);
}
