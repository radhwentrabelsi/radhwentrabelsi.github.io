import { readingSection } from './section-spy';

describe('readingSection', () => {
  const tops = [
    { id: 'certificates', top: -900 },
    { id: 'projects', top: 120 },
    { id: 'contact', top: 1400 },
  ] as const;

  it('donne la dernière partie qui a passé la ligne de lecture', () => {
    expect(readingSection(tops, 300, false)).toBe('projects');
    expect(readingSection(tops, 100, false)).toBe('certificates');
  });

  it('ne donne rien tant que la première partie n’est pas atteinte', () => {
    expect(readingSection(tops, -1000, false)).toBeNull();
  });

  it('donne la dernière partie en bas de page, même si elle est courte', () => {
    expect(readingSection(tops, 300, true)).toBe('contact');
  });
});
