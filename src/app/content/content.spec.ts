import { SKILLS } from './profile';
import { PROJECTS, bySlug } from './projects';

/** Parcourt le contenu et renvoie chaque texte bilingue avec son chemin. */
function texts(value: unknown, path = ''): { path: string; en: string; fr: string }[] {
  if (Array.isArray(value)) return value.flatMap((v, i) => texts(v, `${path}[${i}]`));
  if (value && typeof value === 'object') {
    if ('en' in value && 'fr' in value) return [{ path, ...(value as { en: string; fr: string }) }];
    return Object.entries(value).flatMap(([k, v]) => texts(v, `${path}.${k}`));
  }
  return [];
}

describe('contenu', () => {
  it('a toujours une version anglaise et une version française', () => {
    const incomplete = texts(PROJECTS).filter((t) => !t.en !== !t.fr);
    expect(incomplete).toEqual([]);
  });

  it('a des adresses uniques pour les projets', () => {
    expect(new Set(PROJECTS.map((p) => p.slug)).size).toBe(PROJECTS.length);
  });

  it('ne relie les compétences qu’à des projets qui existent', () => {
    for (const skill of SKILLS)
      for (const slug of skill.projects) expect(bySlug(slug), slug).toBeDefined();
  });
});
