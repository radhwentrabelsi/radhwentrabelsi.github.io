import { same } from '../content/text';
import { Picture, Viewer } from './viewer';

const pictures = ['a', 'b', 'c'].map((src): Picture => ({
  src,
  width: 1,
  height: 1,
  caption: same(src),
}));

describe('Viewer', () => {
  it('ouvre l’image choisie puis fait le tour de la série', () => {
    const viewer = new Viewer();
    viewer.open(pictures, 1);
    expect(viewer.current()?.src).toBe('b');
    viewer.move(1);
    viewer.move(1);
    expect(viewer.current()?.src).toBe('a');
    viewer.move(-1);
    expect(viewer.current()?.src).toBe('c');
  });

  it('n’affiche plus rien une fois fermée', () => {
    const viewer = new Viewer();
    viewer.open(pictures, 0);
    viewer.close();
    viewer.move(1);
    expect(viewer.current()).toBeUndefined();
  });
});
