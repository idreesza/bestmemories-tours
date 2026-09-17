import type { Language } from '@/i18n';
import type { DestinationDetail } from '../destination-details';
import { destinationDetailsAr } from './ar';
import { destinationDetailsFr } from './fr';
import { destinationDetailsEs } from './es';
import { destinationDetailsZh } from './zh';
import { destinationDetailsIt } from './it';
import { destinationDetailsPt } from './pt';

/**
 * Localized long-form content for a destination detail page, keyed by the
 * canonical destination slug. Mirrors the blog-i18n bodies pattern.
 * Shared fields (slug, destinationId, images, related tours) stay canonical.
 */
export interface DestinationDetailTranslation {
  tagline: string;
  tags: string[];
  seoTitle: string;
  metaDescription: string;
  h1: string;
  longDescription: string[];
  facts: string[];
  howToVisit: string;
}

export type DestinationDetailTranslations = Record<string, DestinationDetailTranslation>;

const destinationDetailsByLang: Partial<Record<Language, DestinationDetailTranslations>> = {
  ar: destinationDetailsAr,
  fr: destinationDetailsFr,
  es: destinationDetailsEs,
  zh: destinationDetailsZh,
  it: destinationDetailsIt,
  pt: destinationDetailsPt,
};

/** Whether a full translation exists for this destination slug + language. */
export function hasLocalizedDestinationDetail(slug: string, lang: Language): boolean {
  return Boolean(destinationDetailsByLang[lang]?.[slug]);
}

/**
 * Returns the destination detail with all long-form fields localized for
 * `lang`, falling back to the English source content for any missing piece.
 */
export function getLocalizedDestinationDetail(
  detail: DestinationDetail,
  lang: Language,
): DestinationDetail {
  if (lang === 'en') return detail;
  const tr = destinationDetailsByLang[lang]?.[detail.slug];
  if (!tr) return detail;
  return {
    ...detail,
    seoTitle: tr.seoTitle,
    metaDescription: tr.metaDescription,
    h1: tr.h1,
    longDescription: tr.longDescription,
    facts: tr.facts,
    howToVisit: tr.howToVisit,
  };
}

/**
 * Localized destination display names keyed by canonical slug. Missing
 * entries fall back to the English name.
 */
const destinationNamesByLang: Partial<Record<Language, Record<string, string>>> = {
  ar: {
    petra: 'البتراء',
    'wadi-rum': 'وادي رم',
    'dead-sea': 'البحر الميت',
    jerash: 'جرش',
    amman: 'عمّان',
    aqaba: 'العقبة',
    madaba: 'مادبا',
    'mount-nebo': 'جبل نيبو',
    'baptism-site': 'موقع المعمودية (بيت عني)',
    ajloun: 'عجلون',
    irbid: 'إربد',
    'dana-biosphere': 'محمية ضانا',
    'wadi-mujib': 'وادي الموجب',
    'main-hot-springs': 'حمامات ماعين',
    kerak: 'الكرك',
    'umm-qais': 'أم قيس',
  },
  fr: {
    petra: 'Pétra',
    'wadi-rum': 'Wadi Rum',
    'dead-sea': 'Mer Morte',
    jerash: 'Jérash',
    amman: 'Amman',
    aqaba: 'Aqaba',
    madaba: 'Madaba',
    'mount-nebo': 'Mont Nébo',
    'baptism-site': 'Site du Baptême (Béthanie)',
    ajloun: 'Ajloun',
    irbid: 'Irbid',
    'dana-biosphere': 'Réserve de biosphère de Dana',
    'wadi-mujib': 'Wadi Mujib',
    'main-hot-springs': "Sources chaudes de Ma'in",
    kerak: 'Kérak (Karak)',
    'umm-qais': 'Umm Qais',
  },
  es: {
    petra: 'Petra',
    'wadi-rum': 'Wadi Rum',
    'dead-sea': 'Mar Muerto',
    jerash: 'Jerash',
    amman: 'Ammán',
    aqaba: 'Áqaba',
    madaba: 'Madaba',
    'mount-nebo': 'Monte Nebo',
    'baptism-site': 'Sitio del Bautismo (Betania)',
    ajloun: 'Ajlún',
    irbid: 'Irbid',
    'dana-biosphere': 'Reserva de la Biosfera de Dana',
    'wadi-mujib': 'Wadi Mujib',
    'main-hot-springs': "Aguas termales de Ma'in",
    kerak: 'Kerak (Karak)',
    'umm-qais': 'Umm Qais',
  },
  zh: {
    petra: '佩特拉',
    'wadi-rum': '瓦地伦',
    'dead-sea': '死海',
    jerash: '杰拉什',
    amman: '安曼',
    aqaba: '亚喀巴',
    madaba: '马达巴',
    'mount-nebo': '尼波山',
    'baptism-site': '受洗地（伯大尼）',
    ajloun: '阿杰隆',
    irbid: '伊尔比德',
    'dana-biosphere': '达纳生物圈保护区',
    'wadi-mujib': '穆吉布峡谷',
    'main-hot-springs': '马因温泉',
    kerak: '卡拉克',
    'umm-qais': '乌姆盖斯',
  },
  it: {
    petra: 'Petra',
    'wadi-rum': 'Wadi Rum',
    'dead-sea': 'Mar Morto',
    jerash: 'Jerash',
    amman: 'Amman',
    aqaba: 'Aqaba',
    madaba: 'Madaba',
    'mount-nebo': 'Monte Nebo',
    'baptism-site': 'Sito del Battesimo (Betania)',
    ajloun: 'Ajloun',
    irbid: 'Irbid',
    'dana-biosphere': 'Riserva della biosfera di Dana',
    'wadi-mujib': 'Wadi Mujib',
    'main-hot-springs': "Sorgenti termali di Ma'in",
    kerak: 'Kerak (Karak)',
    'umm-qais': 'Umm Qais',
  },
  pt: {
    petra: 'Petra',
    'wadi-rum': 'Wadi Rum',
    'dead-sea': 'Mar Morto',
    jerash: 'Jerash',
    amman: 'Amã',
    aqaba: 'Aqaba',
    madaba: 'Madaba',
    'mount-nebo': 'Monte Nebo',
    'baptism-site': 'Local do Batismo (Betânia)',
    ajloun: 'Ajloun',
    irbid: 'Irbid',
    'dana-biosphere': 'Reserva da Biosfera de Dana',
    'wadi-mujib': 'Wadi Mujib',
    'main-hot-springs': "Fontes termais de Ma'in",
    kerak: 'Kerak (Karak)',
    'umm-qais': 'Umm Qais',
  },
};

/** Returns the localized destination name, falling back to the English name. */
export function getLocalizedDestinationName(
  slug: string,
  lang: Language,
  fallback: string,
): string {
  if (lang === 'en') return fallback;
  return destinationNamesByLang[lang]?.[slug] ?? fallback;
}

/**
 * Returns the localized name, tagline and tags for a destination card/hero,
 * keyed by the canonical destination slug, falling back to the English values.
 */
export function getLocalizedDestinationCard(
  slug: string,
  lang: Language,
  fallback: { name: string; tagline: string; tags: string[] },
): { name: string; tagline: string; tags: string[] } {
  if (lang === 'en') return fallback;
  const name = getLocalizedDestinationName(slug, lang, fallback.name);
  const tr = destinationDetailsByLang[lang]?.[slug];
  if (!tr) return { ...fallback, name };
  return { name, tagline: tr.tagline, tags: tr.tags };
}
