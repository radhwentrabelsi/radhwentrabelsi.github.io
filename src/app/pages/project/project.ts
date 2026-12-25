import {
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CASES } from '../../content/cases';
import { PROJECTS, bySlug } from '../../content/projects';
import { Language } from '../../core/language';
import { Planet } from '../../motion/planet';
import { NotFound } from '../not-found';
import { Gallery } from './gallery';

const PANELS = ['problem', 'how', 'choices', 'result'] as const;

/** Une étude de cas sur un seul écran : les captures à gauche, les détails en quatre onglets à droite. */
@Component({
  selector: 'app-project',
  imports: [RouterLink, Planet, Gallery, NotFound],
  styleUrl: './project.css',
  templateUrl: './project.html',
})
export class ProjectPage {
  /** Rempli par le routeur à partir de l'adresse. */
  readonly slug = input.required<string>();

  protected readonly language = inject(Language);
  protected readonly lang = this.language.current;
  protected readonly ui = this.language.ui;

  protected readonly project = computed(() => bySlug(this.slug()));
  protected readonly study = computed(() => CASES[this.slug()]);
  /** Le projet d'avant et celui d'après, en boucle. */
  protected readonly neighbours = computed(() => {
    const at = PROJECTS.findIndex((p) => p.slug === this.slug());
    const near = (step: number) => PROJECTS[(at + step + PROJECTS.length) % PROJECTS.length];
    return { previous: near(-1), next: near(1) };
  });

  protected readonly panels = PANELS;
  /** L'onglet ouvert ; un nouveau projet commence toujours par le problème. */
  protected readonly panel = linkedSignal<string, (typeof PANELS)[number]>({
    source: this.slug,
    computation: () => 'problem',
  });
  /** Vrai quand la page tient sur un écran ; sinon les quatre parties se suivent, sans onglets. */
  protected readonly tabbed = signal(false);

  constructor() {
    effect(() => {
      const p = this.project();
      if (p) this.language.describe(`${p.name}, Radhwen Trabelsi`, p.pitch[this.lang()]);
    });
    const destroyed = inject(DestroyRef);
    afterNextRender(() => {
      // La même condition que dans project.css.
      const wide = matchMedia('(min-width: 64.01rem) and (min-height: 36rem)');
      const update = () => this.tabbed.set(wide.matches);
      wide.addEventListener('change', update);
      destroyed.onDestroy(() => wide.removeEventListener('change', update));
      update();
    });
  }

  /** Flèches gauche et droite : l'onglet voisin s'ouvre et prend le focus. */
  protected step(event: Event, move: number): void {
    const at = PANELS.indexOf(this.panel());
    const next = PANELS[(at + move + PANELS.length) % PANELS.length];
    this.panel.set(next);
    const tabs = (event.currentTarget as HTMLElement).querySelectorAll('button');
    tabs[PANELS.indexOf(next)].focus();
  }
}
