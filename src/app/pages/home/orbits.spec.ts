import { PROJECTS } from '../../content/projects';
import { HEIGHT, ORBITS, WIDTH, positionOf } from './orbits';

describe('orbites', () => {
  it('garde chaque planète dans le cadre, à tout moment', () => {
    for (const { slug } of PROJECTS)
      for (let s = 0; s < 120; s += 0.5) {
        const { x, y } = positionOf(slug, s);
        expect(Math.abs(x), slug).toBeLessThan(WIDTH / 2);
        expect(Math.abs(y), slug).toBeLessThan(HEIGHT / 2);
      }
  });

  it('revient au point de départ après un tour', () => {
    const start = positionOf('techshop', 0);
    const later = positionOf('techshop', ORBITS[0].seconds);
    expect(later.x).toBeCloseTo(start.x, 6);
    expect(later.y).toBeCloseTo(start.y, 6);
  });
});
