export interface Review {
  id: number;
  name: string;
  country: string;
  flag: string;
  text: string;
  tour: string;
  rating: number;
}

export const reviews: Review[] = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    country: 'United States',
    flag: 'US',
    text: "Our guide Ahmad was absolutely incredible — he knew every hidden corner of Petra and made our whole family feel so welcome. This was the highlight of our entire trip to Jordan. We have already recommended Best Memories to everyone we know! The personal touch and local knowledge made all the difference.",
    tour: 'Petra Full Day Tour',
    rating: 5,
  },
  {
    id: 2,
    name: 'James & Emily Wright',
    country: 'United Kingdom',
    flag: 'GB',
    text: "We booked the Petra & Wadi Rum 2-day tour and it exceeded every expectation. Khalid took us to places in the desert we never would have found on our own. Sleeping under the stars in the Bedouin camp was magical. The team was professional, friendly, and went above and beyond at every turn.",
    tour: 'Petra & Wadi Rum 2-Day',
    rating: 5,
  },
  {
    id: 3,
    name: 'Marie Dubois',
    country: 'France',
    flag: 'FR',
    text: "Parfait du debut a la fin! Notre guide parlait francais parfaitement et nous a fait decouvrir des endroits secrets de Jordanie. Le tour de Jerash et Amman etait fascinant. Je recommande vivement Best Memories a tous les francophones qui veulent decouvrir la Jordanie authentique.",
    tour: 'Jerash & Amman City Tour',
    rating: 5,
  },
  {
    id: 4,
    name: 'Carlos & Maria Rodriguez',
    country: 'Spain',
    flag: 'ES',
    text: "Increible experiencia! Omar nos guio con tanta pasion y conocimiento. Pudimos ver los sitios biblicos de una manera tan especial. La respuesta por WhatsApp fue inmediata y todo el proceso de reserva muy facil. Sin duda volveremos a Jordania y a Best Memories.",
    tour: 'Religious & Biblical Jordan',
    rating: 5,
  },
  {
    id: 5,
    name: 'Fatima Al-Rashid',
    country: 'Saudi Arabia',
    flag: 'SA',
    text: "تجربة رائعة مع مرشدين محترفين وودودين. استمتعنا جداً بجولة البتراء ووادي رم. الخدمة ممتازة والأسعار شفافة. سنعود بالتأكيد مع عائلتنا الموسعة. شكراً Best Memories على ذكريات لا تُنسى!",
    tour: 'Classical Jordan 3-Day',
    rating: 5,
  },
  {
    id: 6,
    name: 'Hans & Greta Mueller',
    country: 'Germany',
    flag: 'DE',
    text: "Wir haben die Classical Jordan 3-Day Tour gebucht und es war einfach phanomenal. Von der ersten WhatsApp-Nachricht bis zur Abschieds-Umarmung war alles perfekt. Hassan hat uns mit seiner beeindruckenden Kenntnis der biblischen Geschichte verzaubert. Sehr empfehlenswert!",
    tour: 'Classical Jordan 3-Day',
    rating: 5,
  },
];
