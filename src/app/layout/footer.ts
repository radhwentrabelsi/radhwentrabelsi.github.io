import { Component, inject } from '@angular/core';
import { LINKS } from '../content/profile';
import { Language } from '../core/language';

@Component({
  selector: 'app-footer',
  styleUrl: './footer.css',
  template: `
    <footer id="contact">
      <div class="wrap">
        <h2>{{ ui().contact.title }}</h2>
        <p class="text">{{ ui().contact.text }}</p>
        <p class="email">
          <a [href]="'mailto:' + links.email">{{ links.email }}</a>
        </p>
        <p class="links">
          <a [href]="links.linkedin">LinkedIn</a>
          <a [href]="links.github">GitHub</a>
          <a [href]="links.cv.en" download>{{ ui().contact.cvEn }}</a>
          <a [href]="links.cv.fr" download>{{ ui().contact.cvFr }}</a>
        </p>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly ui = inject(Language).ui;
  protected readonly links = LINKS;
}
