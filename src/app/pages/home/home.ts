import { Component, effect, inject } from '@angular/core';
import { Language } from '../../core/language';
import { Certificates } from './certificates';
import { Hero } from './hero';
import { Path } from './path';
import { ProjectList } from './project-list';
import { Skills } from './skills';
import { Studies } from './studies';

@Component({
  selector: 'app-home',
  imports: [Hero, ProjectList, Skills, Studies, Certificates, Path],
  template: `
    <div class="wrap">
      <app-hero />
      <section id="projects"><app-project-list /></section>
      <section id="skills"><app-skills /></section>
      <section id="studies"><app-studies /></section>
      <section id="certificates"><app-certificates /></section>
      <section id="path"><app-path /></section>
    </div>
  `,
})
export class Home {
  constructor() {
    const language = inject(Language);
    effect(() => language.describe(language.ui().title, language.ui().description));
  }
}
