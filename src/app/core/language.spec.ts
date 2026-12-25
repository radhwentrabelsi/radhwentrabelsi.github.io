import { LANGS } from '../content/text';
import { readUrl, translateUrl } from './language';

describe('adresses', () => {
  it.each([
    ['/', '/fr', '/it', '/de', '/es'],
    [
      '/projects/medibook',
      '/fr/projets/medibook',
      '/it/progetti/medibook',
      '/de/projekte/medibook',
      '/es/proyectos/medibook',
    ],
  ])('%s existe dans les cinq langues', (...urls) => {
    for (const from of urls)
      expect(
        LANGS.map((lang) => translateUrl(from, lang)),
        from,
      ).toEqual(urls);
  });

  it('retrouve la langue et le projet', () => {
    expect(readUrl('/de/projekte/medtwin')).toEqual({ lang: 'de', slug: 'medtwin' });
    expect(readUrl('/404')).toEqual({ lang: 'en' });
  });
});
