import { SORTS, apply, shuffle } from './sorts';

describe('tris', () => {
  it.each(SORTS.map((sort) => [sort.run.name, sort] as const))(
    '%s range de la plus haute à la plus basse',
    (_, sort) => {
      for (let round = 0; round < 40; round++) {
        const bars = Array.from({ length: 156 }, () => ({ value: Math.random() }));
        shuffle(bars);
        for (const step of sort.run(bars)) apply(bars, step);
        const values = bars.map((b) => b.value);
        expect(values).toEqual([...values].sort((a, b) => b - a));
      }
    },
  );
});
