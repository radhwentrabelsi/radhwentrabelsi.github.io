import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Language } from '../core/language';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="wrap page">
      <h1>{{ ui().notFound.title }}</h1>
      <p>{{ ui().notFound.text }}</p>
      <p>
        <a [routerLink]="language.home()">{{ ui().notFound.link }}</a>
      </p>
    </section>
  `,
  styles: `
    .page {
      padding-block: clamp(4rem, 12vw, 9rem);
    }
    h1 {
      margin: 0 0 1rem;
      font-size: clamp(2rem, 5vw, 3.75rem);
      line-height: 1.05;
      font-weight: 750;
      font-stretch: 115%;
    }
  `,
})
export class NotFound {
  protected readonly language = inject(Language);
  protected readonly ui = this.language.ui;
}
