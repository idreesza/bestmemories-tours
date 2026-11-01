import { afterEach, describe, expect, it } from 'vitest';
import { getLang, setLang, t } from '@/i18n';

afterEach(async () => {
  await setLang('en');
});

describe('lazy locale dictionaries', () => {
  it.each([
    ['ar', 'hero_title_1'],
    ['fr', 'hero_title_1'],
    ['es', 'hero_title_1'],
    ['zh', 'hero_title_1'],
    ['it', 'hero_title_1'],
    ['pt', 'hero_title_1'],
  ] as const)('loads %s translations on demand', async (language, key) => {
    const english = t(key);
    await setLang(language);

    expect(getLang()).toBe(language);
    expect(t(key)).not.toBe(english);
  });
});
