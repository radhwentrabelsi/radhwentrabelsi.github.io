import { ordinal, t } from './text';

describe('textes', () => {
  it('écrit un rang dans chaque langue', () => {
    expect([1, 2, 3, 11, 22, 112].map((n) => ordinal(n, 'en'))).toEqual([
      '1st',
      '2nd',
      '3rd',
      '11th',
      '22nd',
      '112th',
    ]);
    expect(ordinal(1, 'fr')).toBe('1er');
    expect(ordinal(45, 'fr')).toBe('45e');
    expect(ordinal(45, 'it')).toBe('45°');
    expect(ordinal(45, 'es')).toBe('45.º');
  });

  it('ne laisse pas un signe seul en début de ligne', () => {
    expect(t('', 'Prix : 37 % ?', '', '', '').fr).toBe('Prix\u00a0: 37\u00a0%\u00a0?');
  });
});
