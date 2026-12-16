import { Component, inject } from '@angular/core';
import { AWARDS, CERTIFICATIONS, LANGUAGES, STEPS } from '../../content/profile';
import { Language } from '../../core/language';

@Component({
  selector: 'app-path',
  styleUrl: './path.css',
  template: `
    <h2>{{ ui().path.title }}</h2>
    <p class="intro">{{ ui().path.intro }}</p>

    <div class="columns">
      <ol>
        @for (step of steps; track step.when.en) {
          <li>
            <span class="when">{{ step.when[lang()] }}</span>
            <div>
              <h3>{{ step.title[lang()] }}</h3>
              <p>{{ step.text[lang()] }}</p>
            </div>
          </li>
        }
      </ol>

      <div class="facts">
        <h3>{{ ui().path.languages }}</h3>
        <ul>
          @for (l of languages; track l.en) {
            <li>{{ l[lang()] }}</li>
          }
        </ul>
        <h3>{{ ui().path.certifications }}</h3>
        <ul>
          @for (c of certifications; track c) {
            <li>{{ c }}</li>
          }
        </ul>
        <h3>{{ ui().path.awards }}</h3>
        <ul>
          @for (a of awards; track a.en) {
            <li>{{ a[lang()] }}</li>
          }
        </ul>
      </div>
    </div>
  `,
})
export class Path {
  private readonly language = inject(Language);
  protected readonly lang = this.language.current;
  protected readonly ui = this.language.ui;
  protected readonly steps = STEPS;
  protected readonly languages = LANGUAGES;
  protected readonly certifications = CERTIFICATIONS;
  protected readonly awards = AWARDS;
}
