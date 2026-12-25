/** Une barre du tri. Les champs après « me » ne servent qu'au dessin. */
export interface Bar {
  /** La note qui fixe sa hauteur : seule la mienne est vraie. */
  value: number;
  me: boolean;
  /** Sa couleur, de 0 (la plus basse) à 1 (la plus haute). */
  tone: number;
  x: number;
  /** 1 au moment où l'algorithme la touche, puis elle refroidit. */
  heat: number;
  /** Elle se soulève sous le pointeur. */
  lift: number;
}

/** Comparer deux barres, les échanger, ou déplacer la première à la place de la seconde. */
export type Step = readonly ['compare' | 'swap' | 'move', number, number];

type Values = readonly Pick<Bar, 'value'>[];

export interface Sort {
  cost: string;
  /** Durée du spectacle, en secondes, quel que soit le nombre d'étapes. */
  seconds: number;
  /** Donne les étapes une par une, du plus grand au plus petit ; c'est l'appelant qui les applique. */
  run(bars: Values): Generator<Step>;
}

function* quicksort(bars: Values): Generator<Step> {
  const parts = [[0, bars.length - 1]];
  while (parts.length) {
    const [from, to] = parts.pop()!;
    if (from >= to) continue;
    yield ['swap', (from + to) >> 1, to];
    const pivot = bars[to];
    let edge = from;
    for (let i = from; i < to; i++) {
      yield ['compare', i, to];
      if (bars[i].value <= pivot.value) continue;
      if (edge !== i) yield ['swap', edge, i];
      edge++;
    }
    yield ['swap', edge, to];
    // La partie gauche, la mienne, est triée en dernier.
    parts.push([from, edge - 1], [edge + 1, to]);
  }
}

function* mergeSort(bars: Values): Generator<Step> {
  const count = bars.length;
  for (let width = 1; width < count; width *= 2)
    for (let from = 0; from < count; from += 2 * width) {
      const to = Math.min(from + 2 * width, count);
      let left = from;
      let right = Math.min(from + width, count);
      while (left < right && right < to) {
        yield ['compare', left, right];
        if (bars[left].value < bars[right].value) yield ['move', right++, left];
        left++;
      }
    }
}

function* heapsort(bars: Values): Generator<Step> {
  function* sink(parent: number, size: number): Generator<Step> {
    for (;;) {
      let child = 2 * parent + 1;
      if (child >= size) return;
      if (child + 1 < size) {
        yield ['compare', child, child + 1];
        if (bars[child + 1].value < bars[child].value) child++;
      }
      yield ['compare', parent, child];
      if (bars[parent].value <= bars[child].value) return;
      yield ['swap', parent, child];
      parent = child;
    }
  }
  for (let i = (bars.length >> 1) - 1; i >= 0; i--) yield* sink(i, bars.length);
  for (let last = bars.length - 1; last > 0; last--) {
    yield ['swap', 0, last];
    yield* sink(0, last);
  }
}

function* insertionSort(bars: Values): Generator<Step> {
  for (let i = 1; i < bars.length; i++)
    for (let j = i; j > 0; j--) {
      yield ['compare', j - 1, j];
      if (bars[j - 1].value >= bars[j].value) break;
      yield ['swap', j - 1, j];
    }
}

/** Dans l'ordre des noms de ui().ranking.algorithms. */
export const SORTS: Sort[] = [
  { cost: 'n log n', seconds: 8, run: quicksort },
  { cost: 'n log n', seconds: 8, run: mergeSort },
  { cost: 'n log n', seconds: 9, run: heapsort },
  { cost: 'n²', seconds: 11, run: insertionSort },
];

export function apply<T>(bars: T[], [kind, i, j]: Step): void {
  if (kind === 'swap') [bars[i], bars[j]] = [bars[j], bars[i]];
  if (kind === 'move') bars.splice(j, 0, ...bars.splice(i, 1));
}

export function shuffle<T>(bars: T[]): void {
  for (let i = bars.length - 1; i > 0; i--)
    apply(bars, ['swap', i, Math.floor(Math.random() * (i + 1))]);
}
