export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
  location: string;
}

export const galleryImages: GalleryImage[] = [
  { id: 1, src: '/images/hero/petra-hero.jpg', alt: 'Petra Treasury Al-Khazneh facade at sunrise — private guided tour of Petra, Jordan', category: 'petra', location: 'Petra' },
  { id: 2, src: '/images/jordan-gallery/petra-treasury-al-khazneh-jordan-private-tour.jpg', alt: 'Al-Khazneh Treasury seen from the Siq canyon in Petra, Jordan UNESCO World Heritage Site', category: 'petra', location: 'Petra' },
  { id: 3, src: '/images/tours/petra-full-day.jpg', alt: 'Ad-Deir Monastery in Petra, Jordan — full-day private Petra tour with local guide', category: 'petra', location: 'Petra' },
  { id: 4, src: '/images/jordan-gallery/petra-monastery-ad-deir-hike-jordan.jpg', alt: 'Hiking trail to the Petra Monastery Ad-Deir, Wadi Musa, Jordan', category: 'petra', location: 'Petra' },
  { id: 33, src: '/images/petra-branded/petra-treasury-detail.jpg', alt: 'Detailed carved facade of Petra Treasury Al-Khazneh, Jordan — Petra sightseeing tour', category: 'petra', location: 'Petra' },
  { id: 5, src: '/images/wadi-rum-branded/wadi-rum-desert-panorama.jpg', alt: 'Wadi Rum desert panorama and sandstone mountains, Jordan — Valley of the Moon', category: 'wadi-rum', location: 'Wadi Rum' },
  { id: 6, src: '/images/wadi-rum-branded/wadi-rum-camel-arch.jpg', alt: 'Camel safari beneath a natural rock arch in Wadi Rum, Jordan', category: 'wadi-rum', location: 'Wadi Rum' },
  { id: 7, src: '/images/wadi-rum-branded/wadi-rum-luxury-dome-camp.jpg', alt: 'Luxury glass dome camp overlooking Wadi Rum desert, Jordan', category: 'wadi-rum', location: 'Wadi Rum' },
  { id: 8, src: '/images/wadi-rum-branded/wadi-rum-milky-way-desert.jpg', alt: 'Milky Way over Wadi Rum desert, Jordan — overnight stargazing experience', category: 'wadi-rum', location: 'Wadi Rum' },
  { id: 9, src: '/images/wadi-rum-branded/wadi-rum-desert-camps-night.jpg', alt: 'Illuminated desert camps beneath the stars in Wadi Rum, Jordan', category: 'wadi-rum', location: 'Wadi Rum' },
  { id: 10, src: '/images/dead-sea-branded/dead-sea-resort-view-jordan.jpg', alt: 'Dead Sea resort shoreline and Jordan Valley landscape — private Dead Sea tour in Jordan', category: 'dead-sea', location: 'Dead Sea' },
  { id: 11, src: '/images/dead-sea-branded/dead-sea-salt-crystal-shore-jordan.jpg', alt: 'White salt crystals along the turquoise Dead Sea shore in Jordan', category: 'dead-sea', location: 'Dead Sea' },
  { id: 12, src: '/images/dead-sea-branded/dead-sea-salt-pillars-sunset-jordan.jpg', alt: 'Salt pillars glowing at sunset on the Dead Sea, Jordan', category: 'dead-sea', location: 'Dead Sea' },
  { id: 13, src: '/images/dead-sea-branded/dead-sea-pink-pool-salt-formation-jordan.jpg', alt: 'Pink mineral pool and salt formation near the southern Dead Sea, Jordan', category: 'dead-sea', location: 'Dead Sea' },
  { id: 14, src: '/images/jerash-branded/jerash-colonnaded-street.jpg', alt: 'Jerash Roman ruins — Oval Plaza and colonnaded street in Gerasa, northern Jordan', category: 'amman', location: 'Jerash' },
  { id: 15, src: '/images/jerash-branded/jerash-oval-plaza.jpg', alt: 'Ancient Roman colonnade and Oval Plaza at Jerash archaeological site, Jordan — guided Jerash day tour', category: 'amman', location: 'Jerash' },
  { id: 16, src: '/images/amman-branded/amman-citadel-dome-skyline.jpg', alt: 'Amman city panorama with the Grand Husseini area, capital of Jordan', category: 'amman', location: 'Amman' },
  { id: 17, src: '/images/amman-branded/amman-roman-theater-overlook.jpg', alt: 'Amman Citadel and Roman Theater overlooking downtown Amman, Jordan', category: 'amman', location: 'Amman' },
  { id: 18, src: '/images/amman-branded/amman-rainbow-street.jpg', alt: 'Colorful Rainbow Street and downtown Amman, Jordan — Amman city sightseeing tour', category: 'amman', location: 'Amman' },
  { id: 19, src: '/images/tours/madaba-nebo.jpg', alt: 'Mount Nebo viewpoint over the Holy Land and Jordan Valley — Moses memorial, Jordan', category: 'other', location: 'Mount Nebo' },
  { id: 20, src: '/images/jordan-gallery/mount-nebo-holy-land-viewpoint-jordan.jpg', alt: 'View of the Promised Land from Mount Nebo, Madaba Governorate, Jordan', category: 'other', location: 'Mount Nebo' },
  { id: 21, src: '/images/madaba-branded/madaba-st-george-church-mosaic-map.jpg', alt: 'Madaba Map of the Holy Land in St. George Church, Jordan — famous Byzantine mosaic', category: 'other', location: 'Madaba' },
  { id: 22, src: '/images/madaba-branded/madaba-roman-mosaic-detail.jpg', alt: 'Detailed Roman and Byzantine mosaic artwork in Madaba, Jordan — City of Mosaics cultural tour', category: 'other', location: 'Madaba' },
  { id: 40, src: '/images/madaba-branded/madaba-st-george-church-interior.jpg', alt: 'St. George Greek Orthodox Church interior in Madaba, Jordan — private Madaba sightseeing tour', category: 'other', location: 'Madaba' },
  { id: 41, src: '/images/madaba-branded/madaba-historic-church-stone-facade.jpg', alt: 'Historic stone church façade in Madaba, Jordan — City of Mosaics sightseeing', category: 'other', location: 'Madaba' },
  { id: 42, src: '/images/madaba-branded/madaba-mosaic-museum-floor.jpg', alt: 'Ancient mosaic floor inside a Madaba archaeology museum in Jordan', category: 'other', location: 'Madaba' },
  { id: 23, src: '/images/aqaba-branded/aqaba-south-beach-red-sea-water-sports.jpg', alt: 'South Beach in Aqaba, Jordan with Red Sea water sports and desert mountains — private Aqaba beach tour', category: 'other', location: 'Aqaba' },
  { id: 24, src: '/images/aqaba-branded/aqaba-coral-reef-diving-red-sea.jpg', alt: 'Red Sea coral reef and scuba diver at an Aqaba diving site in southern Jordan', category: 'other', location: 'Aqaba' },
  { id: 25, src: '/images/aqaba-branded/aqaba-ayla-marina-aerial-red-sea.jpg', alt: 'Ayla Marina and turquoise Red Sea coastline from above in Aqaba, Jordan', category: 'other', location: 'Aqaba' },
  { id: 26, src: '/images/tours/dana-biosphere.jpg', alt: 'Dana Biosphere Reserve canyon trails — eco hiking tour in Jordan', category: 'other', location: 'Dana' },
  { id: 27, src: '/images/ajloun-branded/ajloun-castle-walls.jpg', alt: 'Ajloun Castle 12th-century Islamic fortress in the hills of northern Jordan', category: 'other', location: 'Ajloun' },
  { id: 28, src: '/images/ajloun-branded/ajloun-castle-aerial-valley.jpg', alt: 'Qalat Ar-Rabad Ajloun Castle overlooking the Jordan Valley, Jordan', category: 'other', location: 'Ajloun' },
  { id: 29, src: '/images/tours/wadi-mujib.jpg', alt: 'Wadi Mujib Siq Trail canyon river adventure near the Dead Sea, Jordan', category: 'other', location: 'Wadi Mujib' },
  { id: 30, src: '/images/jordan-gallery/wadi-mujib-siq-canyon-adventure-jordan.jpg', alt: 'Canyoning through the Wadi Mujib gorge, Mujib Biosphere Reserve, Jordan', category: 'other', location: 'Wadi Mujib' },
  { id: 31, src: '/images/tours/classical-jordan.jpg', alt: 'Kerak Castle crusader fortress on the King\'s Highway, Jordan', category: 'other', location: 'Kerak' },
  { id: 32, src: '/images/tours/biblical-jordan.jpg', alt: 'Umm Qais Gadara Roman ruins overlooking the Sea of Galilee, northern Jordan', category: 'other', location: 'Umm Qais' },
  { id: 34, src: '/images/queen-alia-airport-branded/queen-alia-international-airport-jordan-aerial-terminal.jpg', alt: 'Queen Alia International Airport in Jordan from above — main gateway for Amman and Jordan tours', category: 'other', location: 'Queen Alia International Airport' },
  { id: 35, src: '/images/queen-alia-airport-branded/queen-alia-airport-jordan-arrivals-terminal.jpg', alt: 'Arrivals terminal and baggage hall at Queen Alia International Airport, Amman, Jordan', category: 'other', location: 'Queen Alia International Airport' },
  { id: 36, src: '/images/queen-alia-airport-branded/queen-alia-international-airport-amm-aerial-view.jpg', alt: 'Aerial view of Queen Alia International Airport AMM and airport roads south of Amman, Jordan', category: 'other', location: 'Queen Alia International Airport' },
  { id: 37, src: '/images/queen-alia-airport-branded/queen-alia-airport-jordan-terminal-exterior-evening.jpg', alt: 'Queen Alia Airport terminal exterior at evening in Jordan — arrival point for Jordan tourism', category: 'other', location: 'Queen Alia International Airport' },
  { id: 38, src: '/images/queen-alia-airport-branded/queen-alia-airport-jordan-interior-terminal-night.jpg', alt: 'Queen Alia International Airport interior at night with Jordan airport terminal architecture', category: 'other', location: 'Queen Alia International Airport' },
  { id: 39, src: '/images/queen-alia-airport-branded/queen-alia-international-airport-jordan-aerial-runways.jpg', alt: 'Queen Alia International Airport runways and terminal complex near Amman, Jordan', category: 'other', location: 'Queen Alia International Airport' },
];
