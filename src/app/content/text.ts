/** Les cinq langues du site ; l'anglais, à la racine, est celle par défaut. */
export const LANGS = ['en', 'fr', 'it', 'de', 'es'] as const;

export type Lang = (typeof LANGS)[number];

/** Un texte écrit dans toutes les langues du site. */
export type Text = Record<Lang, string>;

/** Espaces insécables : un signe ou un « % » ne se retrouve jamais seul au début d'une ligne. */
const tidy = (text: string) =>
  text.replace(/ (?=[:;?!%»]|\d{3}\b)/g, '\u00a0').replace(/« /g, '«\u00a0');

/** Raccourci : anglais, français, italien, allemand, espagnol, toujours dans cet ordre. */
export const t = (en: string, fr: string, it: string, de: string, es: string): Text => ({
  en,
  fr: tidy(fr),
  it: tidy(it),
  de: tidy(de),
  es: tidy(es),
});

/** Un nom propre, identique dans toutes les langues. */
export const same = (text: string): Text => ({ en: text, fr: text, it: text, de: text, es: text });

/** Un rang : 1st, 1er, 1°, 1., 1.º. */
export function ordinal(n: number, lang: Lang): string {
  if (lang === 'fr') return n === 1 ? '1er' : `${n}e`;
  if (lang !== 'en') return `${n}${{ it: '°', de: '', es: '.º' }[lang]}`;
  const teen = n % 100 > 10 && n % 100 < 14;
  return `${n}${(!teen && ['th', 'st', 'nd', 'rd'][n % 10]) || 'th'}`;
}
