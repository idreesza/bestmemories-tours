import type { TranslationKey } from '@/i18n';

/** Standalone entrance ticket prices (without the Jordan Pass), in JD. */
export const entranceFees: [TranslationKey, string][] = [
  ['loc_mount_nebo', '3 JD'],
  ['loc_madaba_churches', '11 JD'],
  ['loc_baptism_site', '12 JD'],
  ['loc_petra', '50 JD'],
  ['loc_wadi_rum', '7 JD'],
  ['loc_ajloun_castle', '3 JD'],
  ['loc_jerash', '10 JD'],
  ['loc_umm_qais', '5 JD'],
  ['loc_blue_mosque', '1 JD'],
  ['loc_roman_theater', '2 JD'],
  ['loc_citadel', '3 JD'],
];

/** Optional on-site private guide fees, in JD ('included' = covered by the ticket price). */
export const guideFees: [TranslationKey, string][] = [
  ['loc_petra', '50 JD'],
  ['loc_citadel', '30 JD'],
  ['loc_jerash', '30 JD'],
  ['loc_ajloun_castle', '15 JD'],
  ['loc_umm_qais', '15 JD'],
  ['loc_baptism_site', 'included'],
  ['loc_roman_theater', '20 JD'],
];
