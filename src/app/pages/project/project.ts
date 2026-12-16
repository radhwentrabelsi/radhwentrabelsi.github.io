import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS, bySlug } from '../../content/projects';
import { Language } from '../../core/language';
import { Viewer } from '../../core/viewer';
import { Figure } from '../../figures/figure';
import { NotFound } from '../not-found';

@Component({
  selector: 'app-project',
  imports: [RouterLink, Figure, NotFound],
  styleUrl: './project.css',
  templateUrl: './project.html',
})
export class ProjectPage {
  /** Rempli par le routeur à partir de l'adresse. */
  readonly slug = input.required<string>();

  protected readonly viewer = inject(Viewer);
  protected readonly language = inject(Language);
  protected readonly lang = this.language.current;
  protected readonly ui = this.language.ui;

  protected readonly project = computed(() => bySlug(this.slug()));
  protected readonly next = computed(() => {
    const i = PROJECTS.findIndex((p) => p.slug === this.slug());
    return PROJECTS[(i + 1) % PROJECTS.length];
  });

  constructor() {
    effect(() => {
      const p = this.project();
      if (p) this.language.describe(`${p.name}, Radhwen Trabelsi`, p.pitch[this.lang()]);
    });
  }
}
