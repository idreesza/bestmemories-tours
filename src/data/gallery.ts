export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
  location: string;
}

export const galleryImages: GalleryImage[] = [
  { id: 1, src: '/images/hero/petra-hero.jpg', alt: 'Petra Treasury', category: 'petra', location: 'Petra' },
  { id: 2, src: '/images/hero/wadi-rum-hero.jpg', alt: 'Wadi Rum Desert', category: 'wadi-rum', location: 'Wadi Rum' },
  { id: 3, src: '/images/hero/dead-sea-hero.jpg', alt: 'Dead Sea Floating', category: 'dead-sea', location: 'Dead Sea' },
  { id: 4, src: '/images/hero/jerash-hero.jpg', alt: 'Jerash Roman Ruins', category: 'amman', location: 'Jerash' },
  { id: 5, src: '/images/tours/petra-full-day.jpg', alt: 'Petra Monastery', category: 'petra', location: 'Petra' },
  { id: 6, src: '/images/tours/wadi-rum-desert.jpg', alt: 'Desert Safari', category: 'wadi-rum', location: 'Wadi Rum' },
  { id: 7, src: '/images/tours/dead-sea-baptism.jpg', alt: 'Baptism Site', category: 'dead-sea', location: 'Bethany' },
  { id: 8, src: '/images/tours/jerash-amman.jpg', alt: 'Amman City', category: 'amman', location: 'Amman' },
  { id: 9, src: '/images/tours/madaba-nebo.jpg', alt: 'Mount Nebo', category: 'other', location: 'Mount Nebo' },
  { id: 10, src: '/images/tours/aqaba-red-sea.jpg', alt: 'Red Sea Coral', category: 'other', location: 'Aqaba' },
  { id: 11, src: '/images/tours/dana-biosphere.jpg', alt: 'Dana Reserve', category: 'other', location: 'Dana' },
  { id: 12, src: '/images/tours/ajloun-castle.jpg', alt: 'Ajloun Castle', category: 'other', location: 'Ajloun' },
  { id: 13, src: '/images/tours/wadi-mujib.jpg', alt: 'Wadi Mujib Canyon', category: 'other', location: 'Wadi Mujib' },
  { id: 14, src: '/images/tours/classical-jordan.jpg', alt: 'Kerak Castle', category: 'other', location: 'Kerak' },
  { id: 15, src: '/images/tours/biblical-jordan.jpg', alt: 'Umm Qais Ruins', category: 'other', location: 'Umm Qais' },
  { id: 16, src: '/images/destinations/amman.jpg', alt: 'Amman Citadel', category: 'amman', location: 'Amman' },
  { id: 17, src: '/images/destinations/aqaba.jpg', alt: 'Aqaba Aerial', category: 'other', location: 'Aqaba' },
  { id: 18, src: '/images/destinations/madaba.jpg', alt: 'Madaba Mosaic', category: 'other', location: 'Madaba' },
  { id: 19, src: '/images/destinations/wadi-rum.jpg', alt: 'Desert Camp', category: 'wadi-rum', location: 'Wadi Rum' },
  { id: 20, src: '/images/tours/petra-wadi-rum-2day.jpg', alt: 'Hot Springs', category: 'dead-sea', location: "Ma'in Hot Springs" },
];
