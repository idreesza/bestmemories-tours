export interface Guide {
  id: string;
  name: string;
  nameAr: string;
  title: string;
  titleAr: string;
  experience: number;
  languages: { code: string; name: string }[];
  bio: string;
  bioAr: string;
  specialties: string[];
  specialtiesAr: string[];
  image: string;
  available: boolean;
}

export const guides: Guide[] = [
  {
    id: 'ahmad',
    name: 'Ahmad Al-Farsi',
    nameAr: 'أحمد الفارسي',
    title: 'Senior Tour Guide & Founder',
    titleAr: 'مرشد سياحي أول ومؤسس',
    experience: 18,
    languages: [
      { code: 'en', name: 'English' },
      { code: 'ar', name: 'Arabic' },
      { code: 'fr', name: 'French' },
    ],
    bio: 'Born and raised in Amman, Ahmad founded Best Memories after years of guiding visitors through Jordan. His deep knowledge of Petra\'s hidden trails and his storytelling ability make every tour unforgettable. He specializes in archaeological sites and loves sharing the stories behind each ancient stone.',
    bioAr: 'وُلد وأُنشأ في عمّان، أسس أحمد Best Memories بعد سنوات من إرشاد الزوار عبر الأردن. معرفته العميقة بمسارات البتراء الخفية وقدرته على سرد القصص تجعل كل جولة لا تُنسى.',
    specialties: ['Petra specialist', 'Archaeological sites', 'Desert camping', 'Biblical tours'],
    specialtiesAr: ['متخصص في البتراء', 'المواقع الأثرية', 'التخييم الصحراوي', 'الجولات التوراتية'],
    image: '/images/guides/guide-ahmad.jpg',
    available: true,
  },
  {
    id: 'khalid',
    name: 'Khalid Mansour',
    nameAr: 'خالد منصور',
    title: 'Tour Guide & Desert Expert',
    titleAr: 'مرشد سياحي وخبير صحراوي',
    experience: 12,
    languages: [
      { code: 'en', name: 'English' },
      { code: 'ar', name: 'Arabic' },
      { code: 'es', name: 'Spanish' },
    ],
    bio: 'Khalid grew up in a Bedouin family near Wadi Rum and knows the desert like the back of his hand. He is passionate about sharing Bedouin culture, from traditional cooking to stargazing. His warm personality and infectious laugh make him a favorite among travelers seeking authentic desert experiences.',
    bioAr: 'نشأ خالد في عائلة بدوية بالقرب من وادي رم ويعرف الصحراء كفاصله. يشعر بالشغف لمشاركة الثقافة البدوية، من الطبخ التقليدي إلى مشاهدة النجوم.',
    specialties: ['Desert safaris', 'Wadi Rum camping', 'Bedouin culture', 'Stargazing'],
    specialtiesAr: ['سفاري الصحراء', 'تخييم وادي رم', 'الثقافة البدوية', 'مشاهدة النجوم'],
    image: '/images/guides/guide-khalid.jpg',
    available: true,
  },
  {
    id: 'omar',
    name: 'Omar Haddad',
    nameAr: 'عمر حداد',
    title: 'Cultural Guide & Driver',
    titleAr: 'مرشد ثقافي وسائق',
    experience: 8,
    languages: [
      { code: 'en', name: 'English' },
      { code: 'ar', name: 'Arabic' },
      { code: 'fr', name: 'French' },
      { code: 'es', name: 'Spanish' },
    ],
    bio: 'Omar combines his love for history with a passion for connecting with people from around the world. A licensed driver-guide, he ensures smooth, comfortable travel between destinations while sharing fascinating stories about Jordan\'s culture, food, and modern life. His recommendations for local restaurants are legendary.',
    bioAr: 'يجمع عمر بين حبه للتاريخ وشغفه بالتواصل مع الناس من جميع أنحاء العالم. كسائق مرشد مرخص، يضمن سفرًا سلسًا ومريحًا بين الوجهات.',
    specialties: ['City tours', 'Food & culture', 'Photography spots', 'Shopping tours'],
    specialtiesAr: ['جولات المدينة', 'الطعام والثقافة', 'أماكن التصوير', 'جولات التسوق'],
    image: '/images/guides/guide-omar.jpg',
    available: true,
  },
  {
    id: 'hassan',
    name: 'Hassan Ibrahim',
    nameAr: 'حسن إبراهيم',
    title: 'Biblical & Religious Guide',
    titleAr: 'مرشد توراتي وديني',
    experience: 22,
    languages: [
      { code: 'en', name: 'English' },
      { code: 'ar', name: 'Arabic' },
      { code: 'fr', name: 'French' },
    ],
    bio: 'With over two decades of experience guiding pilgrims and history enthusiasts, Hassan is our expert on Jordan\'s biblical and religious heritage. He holds a degree in theology and archaeology, and his detailed knowledge of Mount Nebo, the Baptism Site, and Madaba\'s mosaics brings these sacred places to life.',
    bioAr: 'مع أكثر من عقدين من الخبرة في إرشاد الحجاج وعشاق التاريخ، حسن هو خبيرنا في التراث التوراتي والديني للأردن.',
    specialties: ['Biblical sites', 'Religious history', 'Mount Nebo & Madaba', 'Pilgrimage tours'],
    specialtiesAr: ['المواقع التوراتية', 'التاريخ الديني', 'جبل نيبو ومادبا', 'جولات الحج'],
    image: '/images/guides/guide-hassan.jpg',
    available: true,
  },
];
