export interface DestinationDetail {
  destinationId: string;
  slug: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  longDescription: string[];
  facts: string[];
  howToVisit: string;
}

export const destinationDetails: DestinationDetail[] = [
  {
    destinationId: 'petra',
    slug: 'petra',
    seoTitle: 'Petra Jordan — The Rose-Red City | Best Memories Tour Guide',
    metaDescription:
      "Discover Petra, Jordan's most iconic UNESCO World Heritage Site. The Treasury, Monastery, Siq canyon and ancient Nabataean city — explore with a private guide.",
    h1: 'Petra — The Rose-Red City',
    longDescription: [
      'More than two thousand years ago, the Nabataeans — Arab traders grown rich on the frankincense route — carved an entire capital city into the rose-colored sandstone of southern Jordan. Petra was their masterpiece: temples, tombs, theatres and banqueting halls cut directly into the living rock, watered by an ingenious system of channels and cisterns that turned desert into garden. Lost to the Western world after the Crusades, it was famously rediscovered in 1812 by the Swiss explorer Johann Burckhardt, and today it stands as a UNESCO World Heritage Site and one of the New Seven Wonders of the World.',
      'The approach alone is unforgettable. You enter through the Siq, a winding fissure in the mountain barely wide enough for a carriage, its walls soaring 80 meters overhead — until it suddenly opens onto the Treasury (Al-Khazneh), a 40-meter facade so precise it seems stamped into the cliff. Beyond it the city keeps giving: the Street of Facades, the 8,000-seat Theatre, the Royal Tombs glowing pink and gold in the afternoon light, and — for those willing to climb 800 ancient steps — the Monastery (Ad-Deir), even larger than the Treasury and crowning a mountaintop with views to the Great Rift Valley.',
      'Petra rewards time and local knowledge. Trails range from an easy valley stroll to full-day mountain hikes, and a licensed guide transforms carved stones into living history — pointing out details, quiet side paths and photo spots that independent visitors walk straight past.',
    ],
    facts: [
      'UNESCO World Heritage Site since 1985 and one of the New Seven Wonders of the World',
      'Built by the Nabataeans from around the 4th century BC',
      'The Siq entrance canyon is 1.2 km long with walls up to 80 m high',
      'The Treasury facade stands almost 40 m tall',
      'The Monastery climb is about 800 rock-cut steps',
      'Best light for photos: Treasury mid-morning, Royal Tombs late afternoon',
    ],
    howToVisit:
      'Petra is a 3-hour drive south of Amman, and by far the best way to experience it is a private tour with a licensed guide — the site covers over 60 km² and its stories are invisible without local knowledge. Our Petra Full Day Tour includes hotel pickup anywhere in Jordan, entrance fees, a licensed guide and lunch, and multi-day options combine Petra with Wadi Rum and the Dead Sea.',
  },
  {
    destinationId: 'wadi-rum',
    slug: 'wadi-rum',
    seoTitle: 'Wadi Rum Jordan — Desert Safari & Stargazing | Best Memories',
    metaDescription:
      "Wadi Rum, the Valley of the Moon — Jordan's protected desert wilderness. 4x4 safaris, Bedouin camps, camel rides and star-filled skies.",
    h1: 'Wadi Rum — Valley of the Moon',
    longDescription: [
      "T. E. Lawrence called it 'vast, echoing and God-like', and a century later no better description of Wadi Rum has been written. This 720-square-kilometer protected wilderness in Jordan's far south is a landscape of sandstone mountains rising sheer from red sand valleys, natural rock arches, hidden canyons inscribed with 2,500-year-old Thamudic petroglyphs, and a silence so deep it feels physical. UNESCO listed it as a mixed natural-cultural World Heritage Site in 2011, recognizing both its geology and the 12,000 years of human history written on its walls.",
      "The classic way to explore is by 4x4 with a Bedouin driver, bouncing between landmarks — Lawrence Spring, the great red dune, Khazali Canyon, Um Fruth rock bridge — with stops for sweet sage tea in goat-hair tents. Camel treks trace the slower, older rhythm of the desert, and by night the show moves overhead: with virtually zero light pollution, Wadi Rum offers some of the clearest stargazing on the planet. Sleeping at a desert camp, whether an authentic Bedouin tent or a luxury bubble dome, is for many travelers the single best night of their Jordan trip.",
      'Hollywood agrees that nowhere on Earth looks quite like it: Lawrence of Arabia, The Martian, Dune and Star Wars were all filmed among these dunes.',
    ],
    facts: [
      'UNESCO World Heritage Site (2011) covering 720 km²',
      "Nicknamed the 'Valley of the Moon'",
      'Jabal Umm ad Dami (1,854 m), Jordan\'s highest peak, rises here',
      'Over 25,000 rock carvings record 12,000 years of human presence',
      'Film location for Lawrence of Arabia, The Martian and Dune',
      'Among the world\'s best stargazing — virtually zero light pollution',
    ],
    howToVisit:
      'Wadi Rum lies 4 hours south of Amman and 1 hour from Aqaba or Petra. Entry is via the Visitor Centre, and the protected area can only be explored with local Bedouin drivers — which is exactly what our private tours arrange, along with hotel pickup, lunch and sunset timing. Combine it with Petra on our 2-day tour, with an overnight camp stay under the stars.',
  },
  {
    destinationId: 'dead-sea',
    slug: 'dead-sea',
    seoTitle: 'Dead Sea Jordan — Float, Mud Bath & Wellness | Best Memories',
    metaDescription:
      "The Dead Sea — the lowest point on Earth. Float effortlessly, enjoy mineral mud baths, and experience the unique healing waters of Jordan's natural wonder.",
    h1: 'Dead Sea — The Lowest Point on Earth',
    longDescription: [
      "At 430 meters below sea level, the shore of the Dead Sea is the lowest dry land on Earth — and stepping into its water is one of travel's strangest and most delightful sensations. With salinity near 34%, almost ten times that of the ocean, the water simply refuses to let you sink: you bob on the surface like a cork, able to read a newspaper while floating on your back. No swimming skill is required; the sea does all the work.",
      'The same minerals that make swimming impossible make the Dead Sea a natural spa. Its black mud is rich in magnesium, potassium and bromine, prized since the days of Cleopatra — who reportedly ordered cosmetics factories built on its shores. Herod the Great came here for his health two thousand years ago; today, visitors smear themselves head to toe in mud, let it bake in the sun, and rinse off in the buoyant water, emerging with famously soft skin. The dense, oxygen-rich air at this depth and the year-round warm climate complete the therapeutic package.',
      "The setting is as dramatic as the science: the sea fills the deepest gash of the Great Rift Valley, ringed by desert mountains that turn violet at sunset, with the hills of Jerusalem visible across the water. Combine a float with the Baptism Site twenty minutes north, or the hot waterfalls of Ma'in in the canyon above, for a perfect Jordan Valley day.",
    ],
    facts: [
      'Lowest point on Earth — about 430 m below sea level',
      'Water is ~34% salt, nearly 10× saltier than the ocean',
      'Everyone floats — sinking is physically impossible',
      'Mineral mud is exported to spas worldwide',
      'Cleopatra and Herod the Great both prized its therapies',
      'Warm enough to swim year-round, 330+ sunny days',
    ],
    howToVisit:
      'The Dead Sea is under an hour from Amman, making it Jordan\'s easiest day trip. Access is best through beach resorts with showers, pools and facilities — all arranged on our private Dead Sea & Baptism Site tour, which pairs the float with Bethany Beyond the Jordan and includes hotel pickup and a private guide.',
  },
  {
    destinationId: 'jerash',
    slug: 'jerash',
    seoTitle: 'Jerash Jordan — Roman Ruins & Colonnaded Streets | Best Memories',
    metaDescription:
      'Jerash, the Pompeii of the East — the best preserved Roman city outside Italy. Explore colonnaded streets, temples, and ancient theatres with a private guide.',
    h1: 'Jerash — The Pompeii of the East',
    longDescription: [
      "Fifty kilometers north of Amman, in a fertile valley of the Gilead hills, stands the ancient city of Gerasa — modern Jerash — widely considered the best-preserved Roman provincial city on Earth. Buried for centuries under sand and successive earthquakes, then gradually excavated from the 1920s onward, Jerash today presents an almost complete Roman urban plan: gates, plazas, twin theatres, two great temple complexes, churches, baths and a hippodrome, all connected by streets still rutted with chariot tracks.",
      "You enter beneath Hadrian's Arch, raised for the emperor's visit in 129 AD, and pass the hippodrome where 15,000 spectators once watched chariot races. The Oval Plaza is unique in the Roman world — an immense egg-shaped forum ringed by 56 Ionic columns — and from it the Cardo Maximus runs 800 meters north, a colonnaded spine lined with the stumps of shops, fountains and the grand Nymphaeum. Climb to the Temple of Artemis, whose columns still sway imperceptibly in the wind on their ancient foundations, and finish in the South Theatre, where the acoustics are so precise a coin dropped on the stage rings clear in the top row.",
      'Every July the ruins come alive for the Jerash Festival of Culture and Arts, when performances fill the ancient theatres just as they did eighteen centuries ago.',
    ],
    facts: [
      'Among the best-preserved Roman provincial cities in the world',
      'Member of the ancient Decapolis league of ten cities',
      "Hadrian's Arch was built for the emperor's visit in 129 AD",
      'The Oval Plaza is ringed by 56 Ionic columns',
      'The Cardo Maximus colonnaded street runs 800 m',
      'The South Theatre seats 3,000 with near-perfect acoustics',
    ],
    howToVisit:
      "Jerash is just 50 minutes north of Amman. The site is large and its stories need telling — a licensed private guide brings the stones to life. Our Jerash & Amman City Tour covers the ruins in the cool morning hours and pairs them with the capital's Citadel, Roman Theatre and souks in one full day, entrance fees and pickup included.",
  },
  {
    destinationId: 'amman',
    slug: 'amman',
    seoTitle: 'Amman Jordan — Ancient Citadel & Vibrant Capital | Best Memories',
    metaDescription:
      "Explore Amman, Jordan's vibrant capital: the Roman Theatre, Citadel, Rainbow Street, and local markets. Private city tour with a licensed local guide.",
    h1: "Amman — Jordan's Vibrant Capital",
    longDescription: [
      'Amman is one of the oldest continuously inhabited cities on Earth — the biblical Rabbath Ammon, the Greco-Roman Philadelphia — yet it wears its 9,000 years lightly, spreading white limestone houses across nineteen hills in a cheerful jumble of ancient and new. It is the ideal first chapter of any Jordan journey: welcoming, walkable in its historic core, and blessed with the country\'s best food.',
      "History crowns the highest hill. The Citadel (Jabal al-Qal'a) stacks civilizations in one panorama: the Bronze Age walls, the Roman Temple of Hercules with its colossal marble hand, a Byzantine church, and the domed audience hall of the Umayyad Palace — all overlooking the downtown bowl where the 6,000-seat Roman Theatre, still used for concerts, is carved into the hillside. Below, the balad (downtown) hums with gold souks, spice merchants, and Hashem, the fuul-and-falafel institution that has fed kings and taxi drivers alike for a century. No visit is complete without hot knafeh — Jordan's beloved cheese-and-syrup pastry — from Habibah, served on a paper plate in a crowded alley.",
      "West of downtown, Rainbow Street and Jabal al-Weibdeh offer galleries, coffee houses and sunset views over the hills; further west rise the malls and towers of the modern city. Amman is also Jordan's perfect base: Jerash, the Dead Sea, Madaba and Mount Nebo are all within an hour's drive.",
    ],
    facts: [
      'Inhabited for over 9,000 years — among the world\'s oldest cities',
      'Known as Philadelphia in the Greco-Roman era',
      'The Citadel spans Roman, Byzantine and Umayyad remains',
      'The Roman Theatre seats 6,000 and still hosts events',
      'Built originally on seven hills, now sprawling across nineteen',
      'Home to Jordan\'s best street food — knafeh, falafel and fuul',
    ],
    howToVisit:
      'Most journeys begin and end in Amman, and half a day with a local guide unlocks it: Citadel, Roman Theatre, souks and street food in one relaxed loop. Our Jerash & Amman City Tour combines the capital with the Roman north, or ask us for a custom Amman food-and-culture walk.',
  },
  {
    destinationId: 'aqaba',
    slug: 'aqaba',
    seoTitle: 'Aqaba Jordan — Red Sea Diving, Snorkeling & Beach | Best Memories',
    metaDescription:
      'Aqaba on the Red Sea — world-class coral reefs, diving, snorkeling, Aqaba Fort and a lively souk. Explore with a private guide from Best Memories.',
    h1: 'Aqaba — Gateway to the Red Sea',
    longDescription: [
      "Where Jordan meets the Red Sea, the desert performs its final trick: it plunges into water so clear and so alive that Jacques Cousteau ranked these reefs among the world's finest. Aqaba, Jordan's only coastal city, guards 27 kilometers of shoreline at the head of the Gulf of Aqaba, framed by the granite mountains of four countries — you can see Israel, Egypt and Saudi Arabia from its beaches.",
      "Underwater is the main event. More than 20 dive sites shelter over 500 species of coral and fish; sea turtles graze the Japanese Garden reef, lionfish drift over the wreck of the Cedar Pride — a cargo ship deliberately sunk in 1985 to seed new coral — and even a sunken M42 tank has become an artificial reef. The water stays between 21 and 27°C all year, making Aqaba a genuine four-season destination. Snorkelers can reach the best reefs straight from the beach; glass-bottom boats serve those who prefer to stay dry.",
      'On land, Aqaba has been a port for 6,000 years. The Mamluk Fort by the waterfront witnessed the Arab Revolt\'s famous 1917 charge, the ruins of Ayla preserve one of the earliest purpose-built Islamic cities, and the souk fills the evening with grilled seafood, cardamom coffee and the easy-going air of a southern harbor town. One hour from Wadi Rum and two from Petra, Aqaba is the natural finale of a southern Jordan itinerary.',
    ],
    facts: [
      "Jordan's only coastal city — 27 km of Red Sea shoreline",
      'Over 20 dive sites and 500+ species of coral and fish',
      'Water temperature 21–27°C year-round',
      'The Cedar Pride shipwreck is a famous artificial reef',
      'Aqaba Fort played a key role in the 1917 Arab Revolt',
      'A tax-free special economic zone with a lively souk',
    ],
    howToVisit:
      'Aqaba is 4 hours from Amman, 1 hour from Wadi Rum and 2 from Petra, so it slots perfectly at the end of a southern route. Our private Aqaba & Red Sea Adventure covers guided snorkeling with equipment, the fort and old town, and optional diving or a sunset boat trip — with pickup from anywhere in Jordan.',
  },
  {
    destinationId: 'madaba',
    slug: 'madaba',
    seoTitle: 'Madaba Jordan — Mosaic Map & Byzantine Art | Best Memories',
    metaDescription:
      'Madaba, the City of Mosaics — home to the famous 6th-century mosaic map of the Holy Land. Explore Byzantine art and churches with a private guide.',
    h1: 'Madaba — The City of Mosaics',
    longDescription: [
      "Half an hour southwest of Amman, the friendly market town of Madaba hides the greatest concentration of Byzantine mosaics anywhere in the world. Under its ordinary streets lie the floors of a wealthy provincial city of the 6th and 7th centuries, when Madaba's workshops were the finest in the Christian East — and new panels are still being discovered whenever a foundation is dug.",
      "The masterpiece is the Madaba Map, laid around 560 AD in what is now the Greek Orthodox Church of St. George. Assembled from some two million tesserae, it is the oldest surviving cartographic depiction of the Holy Land: Jerusalem appears in astonishing detail with its colonnaded Cardo and the Church of the Holy Sepulchre, the Jordan River teems with fish, and boats sail the Dead Sea. Scholars still use it to locate lost biblical sites. Beyond St. George's, the Archaeological Park shelters the exquisite mosaics of the Church of the Virgin and Hippolytus Hall, and the Church of the Apostles preserves a famous personification of the sea.",
      'Madaba is also simply a pleasant place to be: a historically Christian-Muslim town known for its tolerance, its artisan mosaic workshops where the craft is taught to new generations, its haddad (blacksmith) souk, and some of the best home-style Jordanian restaurants in the country. Pair it with Mount Nebo, ten minutes away, for the classic half-day.',
    ],
    facts: [
      'The Madaba Map (c. 560 AD) is the oldest surviving map of the Holy Land',
      'The map originally contained around 2 million mosaic tesserae',
      'Known as the City of Mosaics — finds continue to this day',
      'Mentioned in the Bible as the Moabite town of Medeba',
      'Home to Jordan\'s renowned mosaic restoration school',
      'Ten minutes from Mount Nebo, Moses\' viewpoint',
    ],
    howToVisit:
      'Madaba is 30 minutes from Amman and pairs naturally with Mount Nebo on our private half-day Madaba & Mount Nebo Tour — church entrance, mosaic workshop visit, licensed guide and hotel pickup included. Add a Dead Sea float in the afternoon for a perfect full day.',
  },
  {
    destinationId: 'mount-nebo',
    slug: 'mount-nebo',
    seoTitle: "Mount Nebo Jordan — Moses' Viewpoint & Biblical Site | Best Memories",
    metaDescription:
      'Mount Nebo, where Moses viewed the Promised Land. Stunning panoramic views across the Jordan Valley, Dead Sea and Jerusalem. A sacred biblical site.',
    h1: "Mount Nebo — Moses' Viewpoint",
    longDescription: [
      "'And Moses went up from the plains of Moab unto the mountain of Nebo... and the Lord shewed him all the land.' For three thousand years, pilgrims have climbed this windswept ridge above the Jordan Valley to stand where Deuteronomy places the final scene of Moses' life — gazing across the Promised Land he was never to enter. The view remains Scripture made visible: the Dead Sea glinting 1,200 meters below, the green ribbon of the Jordan River, the oasis of Jericho, and on clear days the towers of Jerusalem on the far horizon.",
      "Christians built a sanctuary here as early as the 4th century, and the modern Memorial Church of Moses, beautifully restored and reopened in 2016, shelters its successors' floors — some of Jordan's finest Byzantine mosaics, including a celebrated 6th-century hunting-and-pastoral scene signed by its three craftsmen. Outside, Giovanni Fantoni's Brazen Serpent monument twists bronze into a serpent-cross, fusing Moses' bronze serpent with the Crucifixion. Pope John Paul II began his Jubilee pilgrimage here in 2000, planting an olive tree for peace; Pope Benedict XVI followed in 2009.",
      "Mount Nebo is a place of quiet power rather than grand scale — a short visit, but one that stays with travelers of every faith. It sits ten minutes from Madaba and forty from the Baptism Site, anchoring Jordan's biblical circuit.",
    ],
    facts: [
      'Traditional site where Moses viewed the Promised Land (Deuteronomy 34)',
      'Summit stands about 700 m above sea level — 1,100 m above the Dead Sea',
      'Views reach Jericho and, on clear days, Jerusalem',
      'First church built on the summit in the 4th century',
      'Houses some of Jordan\'s finest Byzantine mosaics',
      'Visited by Popes John Paul II (2000) and Benedict XVI (2009)',
    ],
    howToVisit:
      'Mount Nebo is 45 minutes from Amman and 10 from Madaba — the two combine perfectly on our private half-day Madaba & Mount Nebo Tour, or as part of the full Biblical Jordan day with the Baptism Site. Mornings offer the clearest views across the valley.',
  },
  {
    destinationId: 'baptism-site',
    slug: 'baptism-site',
    seoTitle: 'Baptism Site Jordan (Bethany Beyond the Jordan) | Best Memories',
    metaDescription:
      'The Baptism Site of Jesus at Bethany Beyond the Jordan — a UNESCO World Heritage Site and one of the holiest Christian pilgrimage destinations in the world.',
    h1: 'Baptism Site — Bethany Beyond the Jordan',
    longDescription: [
      "'These things were done in Bethany beyond Jordan, where John was baptizing' (John 1:28). On the east bank of the Jordan River, in a hushed landscape of tamarisk and reeds, archaeology and scripture meet at the place where Christian tradition holds that John the Baptist baptized Jesus of Nazareth. Excavations begun in 1996 uncovered exactly what ancient pilgrim accounts described: churches, chapels, baptismal pools and hermit caves clustered around Elijah's Hill and the river spring, built from the earliest centuries of Christianity onward.",
      'UNESCO inscribed the site in 2015, and the world\'s churches have recognized it in the most concrete way possible — Popes John Paul II, Benedict XVI and Francis have all prayed here. The walking route descends through the tamarisk groves past the remains of the 5th-century Church of John the Baptist to the river itself, where pilgrims in white robes still enter the water at a designated baptism spot, just meters across from the western bank.',
      "The experience is striking in its simplicity: no grand basilica, just the quiet river, the ruins, and the same landscape John and Jesus knew. Even non-religious visitors describe it as unexpectedly moving. Twenty minutes from the Dead Sea and under an hour from Amman, it combines naturally with a float at the lowest point on Earth — desert baptism and buoyant sea in one remarkable day.",
    ],
    facts: [
      'UNESCO World Heritage Site since 2015',
      'Identified as Bethany Beyond the Jordan of John 1:28',
      'Churches and baptism pools here date from the 4th century',
      'Visited by three Popes — John Paul II, Benedict XVI and Francis',
      'Pilgrims can enter the Jordan River at the baptism spot',
      '20 minutes from the Dead Sea, 50 from Amman',
    ],
    howToVisit:
      'The site is accessed with official shuttles and guides from the visitor center — logistics our private Dead Sea & Baptism Site Tour handles for you, along with hotel pickup and a Dead Sea resort afternoon. Baptism ceremonies can be arranged with advance notice.',
  },
  {
    destinationId: 'ajloun',
    slug: 'ajloun',
    seoTitle: 'Ajloun Jordan — Medieval Castle & Forest Reserve | Best Memories',
    metaDescription:
      'Ajloun Castle, built by Saladin in the 12th century, overlooks the lush Ajloun Forest Reserve and the Jordan Valley. Explore with a private guide.',
    h1: 'Ajloun — Castle & Forest Reserve',
    longDescription: [
      "Jordan's green north surprises everyone. Around the hill town of Ajloun, the landscape rolls in Mediterranean waves of oak, carob, pistachio and ancient olive groves — and rising from the highest summit stands Qal'at Ar-Rabad, Ajloun Castle, one of the finest examples of medieval Arab military architecture anywhere.",
      "The castle was built in 1184 by Izz ad-Din Usama, nephew and general of Saladin, to counter the Crusader fortress at Belvoir across the Jordan Valley, protect the region's iron mines, and guard the pigeon-post route between Damascus and Cairo. Its position is devastatingly effective: from the tower roof the view commands the Jordan Valley and three wadis, reaching on clear days to the Sea of Galilee. Inside, a compact labyrinth of vaulted galleries, arrow slits, cisterns and a drawbridge gate rewards unhurried exploration — and unlike Jordan's desert castles, Ajloun survives remarkably intact.",
      'Fifteen minutes away, the Ajloun Forest Reserve protects 13 square kilometers of woodland where roe deer have been reintroduced and spring carpets the slopes with wild iris, cyclamen and orchids. Gentle trails link the reserve to village cooperatives — a soap house, a biscuit house, a calligraphy workshop — where local women turn conservation into livelihood. Together, castle and forest make the perfect half-day from Amman, and combine beautifully with Roman Jerash just thirty minutes south.',
    ],
    facts: [
      "Built in 1184 by Saladin's general Izz ad-Din Usama",
      'Guarded iron mines and the Damascus–Cairo pigeon post route',
      'Tower views reach the Sea of Galilee on clear days',
      'Ajloun Forest Reserve protects 13 km² of oak woodland',
      'Spring wildflowers include Jordan\'s national black iris',
      '30 minutes from Jerash — a natural pairing',
    ],
    howToVisit:
      'Ajloun is 90 minutes from Amman. Our private half-day Ajloun Castle & Forest Tour includes the castle, a guided reserve walk and the village cooperatives, and combines seamlessly with Jerash for the complete northern Jordan day. Spring is the season of wildflowers.',
  },
  {
    destinationId: 'dana',
    slug: 'dana-biosphere',
    seoTitle: 'Dana Biosphere Reserve Jordan — Nature & Hiking | Best Memories',
    metaDescription:
      "Dana Biosphere Reserve — Jordan's largest nature reserve. Hike scenic trails, spot rare wildlife, visit Dana Village and meet local Bedouin families.",
    h1: 'Dana Biosphere Reserve',
    longDescription: [
      "Dana is where Jordan shows its wild side. The country's largest nature reserve sweeps down the western edge of the Great Rift Valley from 1,500-meter highlands to the desert floor of Wadi Araba below sea level — a vertical kilometer and a half that packs four distinct bio-geographical zones into one protected area. The result is astonishing diversity: over 800 plant species, 200 bird species, and rare mammals including the Nubian ibex, sand cat, and Syrian wolf all live within its 320 square kilometers.",
      'The gateway is Dana Village, a cluster of 500-year-old stone houses perched on the canyon rim, partially restored after decades of abandonment and now home to guesthouses whose terraces hang over one of the great views of the Middle East: the whole length of Wadi Dana plunging west toward the desert haze. From the village, trails suit every appetite — the easy rim walk, the moderate White Dome trail through juniper and cypress, or the legendary 14-kilometer descent of Wadi Dana itself, dropping through every climate zone to Feynan, where an award-winning candle-lit ecolodge waits at the bottom.',
      'Managed by the Royal Society for the Conservation of Nature, Dana channels tourism income directly into conservation and village livelihoods. It sits an hour north of Petra on the King\'s Highway — the perfect wild interlude between the monuments.',
    ],
    facts: [
      "Jordan's largest nature reserve — about 320 km²",
      'Spans four bio-geographical zones, from 1,500 m to below sea level',
      'Home to 800+ plant species and 200+ bird species',
      'Shelters Nubian ibex, sand cat and Syrian wolf',
      'Dana Village\'s stone houses are around 500 years old',
      'One hour north of Petra on the King\'s Highway',
    ],
    howToVisit:
      "Dana is 3 hours from Amman and 1 from Petra. Our private Dana Biosphere Reserve Tour includes a certified nature guide, the RSCN entrance fee, a picnic lunch and trails matched to your fitness — or extend to an overnight at the Dana Guesthouse or Feynan Ecolodge.",
  },
  {
    destinationId: 'wadi-mujib',
    slug: 'wadi-mujib',
    seoTitle: 'Wadi Mujib Jordan — The Grand Canyon of Jordan | Best Memories',
    metaDescription:
      'Wadi Mujib Siq Trail — wade through dramatic canyons, climb waterfalls and swim natural pools in the lowest nature reserve on Earth. Adventure hiking in Jordan.',
    h1: 'Wadi Mujib — The Grand Canyon of Jordan',
    longDescription: [
      "The Mujib gorge slices a full kilometer deep through the plateau of ancient Moab before emptying into the Dead Sea — which makes the Mujib Biosphere Reserve, at 410 meters below sea level, the lowest nature reserve on the planet. The Bible knows the river as the Arnon, the mighty border of Moab; today adventurers know it as Jordan's best natural water park.",
      "The famous Siq Trail is a two-to-three-hour adventure upstream between sandstone walls so tall and close they swallow the sky. You wade against the current through pools and channels, haul yourself up rope-assisted cascades, and finally arrive at a roaring waterfall in the heart of the canyon — then ride the water back down, half hiking, half sliding through chutes the river has polished for millennia. Life jackets are mandatory and provided; no technical skill is needed, and the reward-to-effort ratio may be the best in the Middle East.",
      'Beyond the Siq, the wider 212-square-kilometer reserve protects ibex, caracal and over 300 plant species across dry trails like the Ibex and Canyon routes. The trail season runs April to October — winter flash floods rule the gorge — and the visitor center sits right on the Dead Sea highway, ten minutes from the resorts. Adventure in the canyon, then a weightless float and mud bath next door: no other combination in Jordan packs so much sensation into a single day.',
    ],
    facts: [
      'The lowest nature reserve on Earth — 410 m below sea level',
      'Known in the Bible as the River Arnon, border of Moab',
      'Canyon walls rise up to 1,000 m over the Siq Trail',
      'Siq Trail open April–October (flash-flood safety)',
      'Minimum age 18 for the water trail; life jackets provided',
      '10 minutes from the Dead Sea resorts',
    ],
    howToVisit:
      'The Mujib Adventure Centre is an hour from Amman on the Dead Sea road. Our private Wadi Mujib Siq Trail Tour covers transport, entrance and equipment, and pairs the canyon with a Dead Sea float in the afternoon — the ultimate adventure-and-relaxation day.',
  },
  {
    destinationId: 'main-hot-springs',
    slug: 'main-hot-springs',
    seoTitle: "Ma'in Hot Springs Jordan — Thermal Waterfalls & Spa | Best Memories",
    metaDescription:
      "Ma'in Hot Springs — Jordan's natural thermal waterfalls and mineral pools in a dramatic desert canyon. A unique wellness and relaxation destination.",
    h1: "Ma'in Hot Springs — Desert Oasis Spa",
    longDescription: [
      "Hidden in a rugged canyon 264 meters below sea level, between Madaba's plateau and the Dead Sea shore, steaming waterfalls pour down cliffs of dark basalt into emerald pools — a sight so improbable in the surrounding desert that Ma'in feels like a mirage. The springs (Hammamat Ma'in in Arabic) are fed by winter rains that percolate deep underground, are heated by lava fissures, and re-emerge at up to 63°C, cascading over the canyon walls in more than sixty separate springs.",
      'People have soaked here for millennia. Herod the Great crossed from his fortress at Machaerus to take these waters for his ailments, and Roman and Byzantine bathers followed; the tradition never stopped, and today Jordanian families and international travelers share the public hot waterfall pools, while a resort and spa built into the canyon offers private thermal pools, hammams and treatments beneath the falls. The water\'s mix of sodium, calcium, magnesium and radon-free minerals is credited with easing joint, skin and circulation complaints — but you don\'t need a diagnosis to enjoy standing under a naturally hot waterfall in a desert gorge.',
      "Ma'in sits 30 minutes from Madaba and 30 from the Dead Sea, making it the wellness link in the Jordan Valley circuit: Mount Nebo's views, Madaba's mosaics, a thermal soak, and a Dead Sea float can all fit in one indulgent day.",
    ],
    facts: [
      'Over 60 thermal springs, with water up to 63°C',
      'The canyon floor lies 264 m below sea level',
      'Herod the Great bathed here two millennia ago',
      'Waters are rich in sodium, calcium and magnesium',
      'Thermal waterfalls drop from over 100 m',
      '30 minutes from both Madaba and the Dead Sea',
    ],
    howToVisit:
      "Ma'in is an easy add-on to any Dead Sea or Madaba itinerary — around 90 minutes from Amman. Ask us to include the hot springs in a private Dead Sea day or a custom wellness tour; we arrange entrance, timing and, if you wish, spa reservations at the canyon resort.",
  },
  {
    destinationId: 'kerak',
    slug: 'kerak',
    seoTitle: 'Kerak (Karak) Castle Jordan — Crusader Fortress | Best Memories',
    metaDescription:
      'Kerak Castle — a mighty Crusader fortress perched on a mountain peak above the Dead Sea valley. One of the most impressive medieval castles in the Middle East.',
    h1: 'Kerak — Crusader Castle on the Mountain',
    longDescription: [
      'Riding the King\'s Highway south from Madaba, you see it long before you arrive: a dark stone crown on a mountain ridge 900 meters above the Dead Sea valley. Kerak Castle is one of the largest and best-preserved Crusader fortresses in the Middle East, a vast ship of stone 220 meters long whose galleries, stables and dungeons burrow seven levels deep into the ridge it commands.',
      "The Crusaders of the Kingdom of Jerusalem built it from 1142 as the capital of Oultrejourdain, taxing the caravans that passed between Damascus and Mecca. Under its most infamous lord, Raynald of Châtillon, those attacks on Muslim caravans provoked Saladin himself; after the Crusader catastrophe at Hattin in 1187, Saladin's armies besieged Kerak for months until it fell in 1188. The Mamluks under Baybars later enlarged it, and their finely drafted masonry is easy to spot beside the rougher Crusader stone. Walking the dim vaulted galleries with a guide — kitchens, barracks, a chapel, cisterns — is as close to the world of the Crusades as the Middle East offers.",
      'The town of Kerak around the castle remains a lively provincial capital with a historically mixed Christian and Muslim population, famous for its hospitality and for jameed — the dried yogurt at the heart of mansaf, Jordan\'s national dish, which was born in these highlands. Kerak breaks the journey perfectly between Amman or the Dead Sea and Petra.',
    ],
    facts: [
      'One of the largest Crusader castles in the Levant — 220 m long',
      'Built from 1142 as capital of Crusader Oultrejourdain',
      'Besieged and captured by Saladin\'s forces in 1188',
      'Seven levels of vaulted galleries burrow into the ridge',
      'Later expanded by the Mamluk sultan Baybars',
      'Kerak highlands are the birthplace of mansaf, Jordan\'s national dish',
    ],
    howToVisit:
      "Kerak lies on the King's Highway, about 2 hours from Amman and 2 from Petra — ideal as a guided stop on the scenic route south, or as part of our Classical Jordan itineraries. A guide makes the difference: the castle's seven levels tell their story only to those who know where to look.",
  },
  {
    destinationId: 'umm-qais',
    slug: 'umm-qais',
    seoTitle: 'Umm Qais Jordan — Greek-Roman Ruins & Triple Country View | Best Memories',
    metaDescription:
      'Umm Qais (Gadara) — ancient Greek-Roman Decapolis city with breathtaking views of Jordan, Syria and Israel. Explore ruins and mosaics with a private guide.',
    h1: 'Umm Qais — Where Three Countries Meet',
    longDescription: [
      "In Jordan's far northwest corner, ancient Gadara crowns a ridge with the most extraordinary panorama in the country: the Sea of Galilee shimmering below, the Golan Heights rising beyond it, the Yarmouk gorge at your feet — Jordan, Israel and Syria in a single sweep of the eye. The ancients chose their real estate well.",
      'Gadara was no provincial backwater. A proud member of the Decapolis, it was famed across the classical world as a city of philosophers and poets — Menippus the satirist, Meleager the love poet, and Philodemus, teacher of Virgil, were all Gadarenes. The Gospels place the Miracle of the Swine "in the country of the Gadarenes," drawing Christian pilgrims here since Byzantine times. What sets the ruins apart visually is their material: Gadara built in black basalt, and its dark colonnaded street, its brooding West Theatre with seats of polished black stone, and its basilica terrace make a striking contrast to the honey-colored ruins elsewhere in Jordan.',
      "Alongside the ancient city stands a late-Ottoman village of basalt cottages, elegantly repurposed into a museum and a celebrated terrace restaurant whose tables enjoy that triple-country view — arguably the best lunch panorama in the Middle East. Far fewer visitors reach Umm Qais than Jerash, which is precisely its charm: history, poetry and one of the region's great landscapes, mostly to yourself.",
    ],
    facts: [
      'Ancient Gadara, a city of the Decapolis league',
      'Views span the Sea of Galilee, Golan Heights and Yarmouk gorge',
      'Built distinctively of black basalt stone',
      'Home city of poets Meleager and Menippus',
      'Gospel setting of the Miracle of the Swine',
      'Ottoman village houses now hold a museum and terrace restaurant',
    ],
    howToVisit:
      'Umm Qais is about 2 hours north of Amman and combines naturally with Jerash and Ajloun on a full northern day, or features on our Biblical Jordan itineraries. Time your visit for lunch on the terrace — the view across the Sea of Galilee is unforgettable.',
  },
];

export function getDestinationDetailBySlug(slug: string): DestinationDetail | undefined {
  return destinationDetails.find((d) => d.slug === slug);
}

export function getDestinationDetailById(id: string): DestinationDetail | undefined {
  return destinationDetails.find((d) => d.destinationId === id);
}
