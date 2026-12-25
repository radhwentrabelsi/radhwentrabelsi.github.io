import { Signal, computed, inject } from '@angular/core';
import { Ui } from '../content/ui';
import { Language } from '../core/language';
import { Motion } from '../core/motion';

type Figures = Ui['figures'];

/** Les textes du schéma d'un projet, dans la langue de la page. */
export function figureText<Slug extends keyof Figures>(slug: Slug): Signal<Figures[Slug]> {
  const { ui } = inject(Language);
  return computed(() => ui().figures[slug]);
}

/** L'étape en cours d'un schéma qui en compte count ; animations coupées, il montre l'étape still. */
export function cycle(count: number, still: number): Signal<number> {
  const motion = inject(Motion);
  return computed(() => (motion.on() ? motion.step() % count : still));
}
