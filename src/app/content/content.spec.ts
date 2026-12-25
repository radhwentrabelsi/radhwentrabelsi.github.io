import { CASES } from './cases';
import { CERTIFICATES } from './certificates';
import { EDUCATION, LANGUAGES, LINKS, WORK } from './profile';
import { PROJECTS, bySlug } from './projects';
import { SKILLS, TOOLKIT } from './skills';
import { FIELDS } from './studies';
import { LANGS } from './text';
import { UI } from './ui';

/** Parcourt le contenu et renvoie le chemin de chaque texte absent d'une des langues. */
function missing(value: unknown, path: string): string[] {
  if (!value || typeof value !== 'object') return [];
  const lacking = 'en' in value ? LANGS.filter((l) => !(value as Record<string, string>)[l]) : [];
  if ('en' in value) return lacking.map((l) => `${path}.${l}`);
  return Object.entries(value).flatMap(([key, child]) => missing(child, `${path}.${key}`));
}

/** La forme d'un texte d'interface : ses clés et la longueur de ses listes. */
const shape = (value: unknown): unknown =>
  value && typeof value === 'object'
    ? Object.entries(value).map(([key, child]) => [key, shape(child)])
    : !!value;

describe('contenu', () => {
  it('est écrit dans les cinq langues', () => {
    const content = { PROJECTS, CASES, CERTIFICATES, WORK, EDUCATION, LANGUAGES, SKILLS, TOOLKIT };
    expect(missing({ ...content, FIELDS, LINKS }, '')).toEqual([]);
  });

  it.each(LANGS)('a une interface complète en %s', (lang) => {
    expect(shape(UI[lang])).toEqual(shape(UI.en));
  });

  it('donne une étude de cas et une adresse unique à chaque projet', () => {
    const slugs = PROJECTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(Object.keys(CASES).sort()).toEqual([...slugs].sort());
  });

  it('ne relie les compétences qu’à des projets qui existent', () => {
    for (const skill of SKILLS)
      for (const slug of skill.projects) expect(bySlug(slug), slug).toBeDefined();
  });

  it('garde les adresses des certificats, écrites dans les CV', () => {
    const names = CERTIFICATES.flatMap((g) => g.items).map((c) => c.image.src);
    for (const name of [
      'tcf',
      'ielts',
      'scrum-fundamentals',
      'scrum-devops',
      'kanban-essentials',
      'fortinet-cybersecurity',
      'fortinet-firewall',
      'hackathon-trophy',
      'hackathon-distinction',
      'laureates',
      'merit',
      'star-cinema',
      'theatre',
      'labyrinth',
    ])
      expect(names).toContain(`certificates/${name}.webp`);
  });
});
