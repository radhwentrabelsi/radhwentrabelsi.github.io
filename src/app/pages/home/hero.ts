import { Component, inject } from '@angular/core';
import { Language } from '../../core/language';

@Component({
  selector: 'app-hero',
  styleUrl: './hero.css',
  template: `
    <div class="headline">
      <h1>Radhwen<br />TRABELSI</h1>
    </div>
    <p class="role">{{ ui().hero.role }}</p>

    <div class="intro">
      <img src="portrait.webp" width="250" height="250" [alt]="ui().hero.portrait" />
      <p class="lead">{{ ui().hero.intro }}</p>
      <dl>
        @for (fact of ui().hero.facts; track fact[0]) {
          <div>
            <dt>{{ fact[0] }}</dt>
            <dd>{{ fact[1] }}</dd>
          </div>
        }
      </dl>
    </div>
  `,
})
export class Hero {
  protected readonly ui = inject(Language).ui;
}
