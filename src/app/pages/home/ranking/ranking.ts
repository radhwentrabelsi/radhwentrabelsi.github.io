import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { ordinal } from '../../../content/text';
import { Language } from '../../../core/language';
import { Motion } from '../../../core/motion';
import { Theme } from '../../../core/theme';
import { animate } from '../../../motion/animate';
import { Horizon } from './horizon';
import { Bar, SORTS, Step, apply, shuffle } from './sorts';

/** Nombre d'étudiants de ma promotion de deuxième année. */
const STUDENTS = 156;

/** Ma note est la vraie ; les autres suivent une courbe en cloche inventée. */
const classroom = (): Bar[] =>
  Array.from({ length: STUDENTS }, (_, rank) => {
    const share = 1 - (rank + 0.5) / STUDENTS;
    const value = rank ? 11.4 + 1.2 * Math.log(share / (1 - share)) : 17.97;
    return { value, me: !rank, tone: share, x: 0, heat: 0, lift: 0 };
  });

type Phase = 'mix' | 'sort' | 'check' | 'rest';

/** Ma promotion, triée en direct par quatre algorithmes, sur l'horizon d'une planète. */
@Component({
  selector: 'app-ranking',
  styleUrl: './ranking.css',
  template: `
    <div class="zone" #zone (pointermove)="point($event)" (pointerleave)="pointer = null">
      <canvas #canvas role="img" [attr.aria-label]="t().chart"></canvas>
      <span class="tag" #tag>{{ place() }}</span>
    </div>
    <div class="wrap ground">
      <div>
        <p>
          {{ t().intro }} <b>{{ t().me }}</b> {{ t().note }}
        </p>
        <p class="count">{{ status() }}</p>
      </div>
      <div class="choice" role="group" [attr.aria-label]="t().choose">
        @for (name of t().algorithms; track $index) {
          <button
            type="button"
            class="pill"
            [attr.aria-pressed]="$index === chosen()"
            (click)="begin($index)"
          >
            {{ name }}
          </button>
        }
      </div>
    </div>
  `,
})
export class Ranking {
  private readonly language = inject(Language);
  private readonly motion = inject(Motion);
  private readonly theme = inject(Theme);
  protected readonly t = computed(() => this.language.ui().ranking);

  protected readonly chosen = signal(0);
  private readonly comparisons = signal(0);
  private readonly moves = signal(0);
  private readonly rank = signal(1);
  private readonly done = signal(true);

  protected readonly status = computed(() => {
    const [t, sort] = [this.t(), SORTS[this.chosen()]];
    const count = (n: number) => n.toLocaleString(this.language.current());
    return `${t.algorithms[this.chosen()]}, ${sort.cost}: ${count(this.comparisons())} ${t.comparisons}, ${count(this.moves())} ${t.moves}`;
  });
  protected readonly place = computed(() =>
    this.done() ? this.t().first : this.t().place + ordinal(this.rank(), this.language.current()),
  );

  private readonly zone = viewChild.required<ElementRef<HTMLElement>>('zone');
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly tag = viewChild.required<ElementRef<HTMLElement>>('tag');

  private horizon?: Horizon;
  private readonly bars = classroom();
  private steps?: Generator<Step>;
  private phase: Phase = 'rest';
  private clock = 0;
  private spin = 0;
  private dawn = 1;
  private total = 0;
  private played = 0;
  private compared = 0;
  private checked = 0;
  private published = 0;
  /** Position du pointeur sur l'horizon : les barres voisines se soulèvent. */
  protected pointer: number | null = null;

  constructor() {
    const destroyed = inject(DestroyRef);
    animate((seconds) => this.tick(seconds));
    afterNextRender(() => {
      this.horizon = new Horizon(this.canvas().nativeElement);
      const resized = new ResizeObserver(() => this.fit());
      resized.observe(this.zone().nativeElement);
      destroyed.onDestroy(() => resized.disconnect());
      this.fit();
      this.begin(0);
    });
    // Un nouveau mode change les couleurs ; des animations coupées montrent le résultat.
    effect(() => {
      this.theme.dark();
      const on = this.motion.on();
      untracked(() => {
        if (!on && this.horizon) this.begin(this.chosen());
        this.fit();
      });
    });
  }

  protected point(event: PointerEvent): void {
    this.pointer = event.clientX - this.zone().nativeElement.getBoundingClientRect().left;
  }

  /** Mélange la promotion, puis lance l'algorithme choisi. */
  protected begin(index: number): void {
    const { bars } = this;
    shuffle(bars);
    // Je pars toujours de loin : on voit ma barre traverser l'horizon.
    const mine = bars.findIndex((bar) => bar.me);
    if (mine < 90) apply(bars, ['swap', mine, 100 + Math.floor(Math.random() * 50)]);
    const copy = [...bars];
    this.total = 0;
    let comparisons = 0;
    for (const step of SORTS[index].run(copy)) {
      apply(copy, step);
      this.total++;
      if (step[0] === 'compare') comparisons++;
    }
    this.steps = SORTS[index].run(bars);
    this.phase = 'mix';
    this.clock = this.played = this.compared = 0;
    this.chosen.set(index);
    this.done.set(false);
    this.publish();
    if (this.motion.on()) return;
    this.comparisons.set(comparisons);
    this.moves.set(this.total - comparisons);
    this.finish();
    this.draw();
  }

  /** Va directement au résultat. */
  private finish(): void {
    this.bars.sort((a, b) => b.value - a.value);
    this.phase = 'rest';
    this.dawn = 1;
    this.done.set(true);
    this.rest();
  }

  private rest(): void {
    this.bars.forEach((bar, rank) => {
      bar.x = this.horizon?.at(rank) ?? 0;
      bar.heat = bar.lift = 0;
    });
  }

  private fit(): void {
    if (!this.horizon) return;
    const { clientWidth, clientHeight } = this.zone().nativeElement;
    this.horizon.fit(clientWidth, clientHeight, STUDENTS);
    if (this.phase === 'rest') this.rest();
    this.draw();
  }

  private tick(seconds: number): void {
    const { bars } = this;
    const ease = (speed: number) => 1 - Math.exp(-seconds * speed);
    this.clock += seconds;
    this.spin += seconds;
    let light = 0;
    if (this.phase === 'mix' && this.clock > 0.9) this.enter('sort');
    else if (this.phase === 'sort') light = this.sort();
    else if (this.phase === 'check') light = this.check();
    else if (this.phase === 'rest') {
      light = 1;
      if (this.clock > 6) this.begin((this.chosen() + 1) % SORTS.length);
    }
    this.dawn += (light - this.dawn) * ease(2.4);
    const slide = ease(this.phase === 'mix' ? 7 : 18);
    bars.forEach((bar, rank) => {
      bar.x += (this.horizon!.at(rank) - bar.x) * slide;
      bar.heat *= Math.exp(-seconds * 9);
      const away = this.pointer === null ? 9 : (bar.x - this.pointer) / 60;
      bar.lift += (Math.exp(-away * away) * 0.17 - bar.lift) * ease(12);
    });
    this.draw();
  }

  private enter(phase: Phase): void {
    this.phase = phase;
    this.clock = 0;
  }

  /** Joue les étapes prévues pour cet instant ; renvoie la lumière du ciel. */
  private sort(): number {
    const { bars } = this;
    const part = Math.min(1, this.clock / SORTS[this.chosen()].seconds);
    for (const goal = Math.floor(this.total * part); this.played < goal; this.played++) {
      const step: Step = this.steps!.next().value;
      const [kind, i, j] = step;
      if (kind === 'compare') this.compared++;
      const touched = [bars[i], bars[j]];
      apply(bars, step);
      for (const bar of touched) bar.heat = 1;
    }
    if (this.played >= this.total) {
      this.steps!.next();
      this.checked = 0;
      this.done.set(true);
      this.enter('check');
      this.publish();
    } else if (performance.now() - this.published > 90) this.publish();
    return 0.55 * part * part;
  }

  /** Une vague de lumière vérifie l'ordre, de gauche à droite. */
  private check(): number {
    for (const goal = Math.min(STUDENTS, (this.clock / 0.9) * STUDENTS); this.checked < goal;)
      this.bars[this.checked++].heat = 1;
    if (this.checked >= STUDENTS) this.enter('rest');
    return 1;
  }

  /** Le texte ne suit pas chaque image : onze fois par seconde suffisent. */
  private publish(): void {
    this.published = performance.now();
    this.comparisons.set(this.compared);
    this.moves.set(this.played - this.compared);
    this.rank.set(this.bars.findIndex((bar) => bar.me) + 1);
  }

  private draw(): void {
    if (!this.horizon) return;
    const tip = this.horizon.draw(this.bars, this.dawn, this.spin);
    const tag = this.tag().nativeElement;
    const right = this.zone().nativeElement.clientWidth - tag.offsetWidth - 8;
    const x = Math.max(8, Math.min(right, tip.x - 4));
    tag.style.translate = `${x}px ${tip.y - tag.offsetHeight - 4}px`;
  }
}
