import { translateUrl } from './language';

describe('translateUrl', () => {
  it.each([
    ['/', '/fr'],
    ['/projects/medibook', '/fr/projets/medibook'],
    ['/404', '/fr'],
  ])('%s devient %s en français', (en, fr) => expect(translateUrl(en)).toBe(fr));

  it.each([
    ['/fr', '/'],
    ['/fr/projets/medibook', '/projects/medibook'],
  ])('%s devient %s en anglais', (fr, en) => expect(translateUrl(fr)).toBe(en));
});
