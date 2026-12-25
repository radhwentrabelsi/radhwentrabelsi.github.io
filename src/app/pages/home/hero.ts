import { Component, inject } from '@angular/core';
import { LINKS } from '../../content/profile';
import { Language } from '../../core/language';
import { Orbit } from './orbit';

/** Premier écran : qui je suis à gauche, mes projets en orbite à droite. */
@Component({
  selector: 'app-hero',
  imports: [Orbit],
  styleUrl: './hero.css',
  template: `
    <div class="text">
      <h1>Radhwen<br />TRABELSI</h1>
      <div class="person">
        <img src="portrait.webp" width="250" height="250" [alt]="ui().hero.portrait" />
        <p>
          <b>{{ ui().hero.role }}</b> {{ ui().hero.intro }}
        </p>
      </div>
      <p class="seeking">{{ ui().hero.seeking }}</p>
      <p class="next">{{ ui().hero.next }}</p>
      <p class="links">
        <a [href]="'mailto:' + links.email">Email</a>
        <a [href]="links.linkedin">LinkedIn</a>
        <a [href]="links.github">GitHub</a>
      </p>
    </div>
    <app-orbit />
  `,
})
export class Hero {
  protected readonly ui = inject(Language).ui;
  protected readonly links = LINKS;
}
