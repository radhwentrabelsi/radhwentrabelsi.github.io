import { Component, computed, inject } from '@angular/core';
import { LINKS } from '../content/profile';
import { LANGS } from '../content/text';
import { UI } from '../content/ui';
import { Language } from '../core/language';

@Component({
  selector: 'app-footer',
  styleUrl: './footer.css',
  template: `
    <footer id="contact" [class.short]="language.isProject()">
      <div class="wrap">
        <h2>{{ ui().contact.title }}</h2>
        <div class="columns">
          <div>
            <p>{{ ui().contact.text }}</p>
            <p>{{ ui().contact.letters }}</p>
          </div>
          <div>
            <p class="email">
              <a [href]="'mailto:' + links.email">{{ links.email }}</a>
            </p>
            <p class="links">
              <a [href]="links.linkedin">LinkedIn</a>
              <a [href]="links.github">GitHub</a>
            </p>
            <p class="links cvs">
              <span>{{ ui().contact.cv }}</span>
              @for (cv of cvs(); track cv.lang) {
                <a [href]="cv.url" [attr.hreflang]="cv.lang" [attr.lang]="cv.lang" download>{{
                  cv.name
                }}</a>
              }
            </p>
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  protected readonly language = inject(Language);
  protected readonly ui = this.language.ui;
  protected readonly links = LINKS;
  /** Le CV dans la langue de la page d'abord. */
  protected readonly cvs = computed(() => {
    const current = this.language.current();
    return [current, ...LANGS.filter((lang) => lang !== current)].map((lang) => ({
      lang,
      name: UI[lang].name,
      url: LINKS.cv[lang],
    }));
  });
}
