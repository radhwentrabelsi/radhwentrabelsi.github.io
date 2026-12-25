import { Component, effect, inject } from '@angular/core';
import { Language } from '../../core/language';
import { Certificates } from './certificates';
import { Hero } from './hero';
import { Path } from './path';
import { ProjectList } from './project-list';
import { Ranking } from './ranking/ranking';
import { Skills } from './skills';
import { Studies } from './studies';

@Component({
  selector: 'app-home',
  imports: [Hero, Ranking, Certificates, ProjectList, Skills, Studies, Path],
  template: `
    <div class="first">
      <app-hero class="wrap" />
      <app-ranking />
    </div>
    <div class="wrap">
      <section id="projects"><app-project-list /></section>
      <section id="certificates"><app-certificates /></section>
      <section id="skills"><app-skills /></section>
      <section id="studies"><app-studies /></section>
      <section id="path"><app-path /></section>
    </div>
  `,
  styles: `
    /* Le premier écran se termine toujours sur l'horizon, quelle que soit sa hauteur. */
    .first {
      display: flex;
      flex-direction: column;
      min-height: calc(100svh - var(--header));
    }
    #projects {
      position: relative;
      padding-top: clamp(4rem, 6vw, 5.5rem);
    }
  `,
})
export class Home {
  constructor() {
    const language = inject(Language);
    effect(() => language.describe(language.ui().title, language.ui().description));
  }
}
