import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LINKS } from '../content/profile';
import { Language } from '../core/language';
import { Theme } from '../core/theme';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  styleUrl: './header.css',
  template: `
    <a class="skip" [routerLink]="[]" fragment="main">{{ ui().skip }}</a>
    <header class="wrap">
      @if (!language.isHome()) {
        <a class="name" [routerLink]="language.home()">Radhwen Trabelsi</a>
      }
      <nav>
        @for (id of sections; track id) {
          <a
            [routerLink]="language.home()"
            [fragment]="id"
            [class.wide]="id === 'certificates' || id === 'studies'"
            >{{ ui().nav[id] }}</a
          >
        }
      </nav>
      <div class="tools">
        <a [routerLink]="language.otherUrl()" [attr.hreflang]="other()" [attr.lang]="other()">{{
          ui().otherLang
        }}</a>
        <button type="button" (click)="theme.toggle()">
          {{ theme.dark() ? ui().lightMode : ui().darkMode }}
        </button>
        <a class="cv" [href]="links.cv[language.current()]" download>{{ ui().cv }}</a>
      </div>
    </header>
  `,
})
export class Header {
  protected readonly language = inject(Language);
  protected readonly theme = inject(Theme);
  protected readonly ui = this.language.ui;
  protected readonly links = LINKS;
  protected readonly sections = [
    'projects',
    'skills',
    'studies',
    'certificates',
    'path',
    'contact',
  ] as const;

  protected other(): string {
    return this.language.current() === 'fr' ? 'en' : 'fr';
  }
}
