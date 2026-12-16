import { Component, inject, signal } from '@angular/core';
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
    <header class="wrap" (keydown.escape)="open.set(false)">
      <a
        class="name"
        [class.home]="language.isHome()"
        [routerLink]="language.home()"
        (click)="open.set(false)"
        >Radhwen Trabelsi</a
      >
      <button
        class="toggle"
        type="button"
        aria-controls="menu"
        [attr.aria-expanded]="open()"
        (click)="open.set(!open())"
      >
        {{ open() ? ui().viewer.close : ui().menu }}
      </button>
      <div id="menu" class="menu" [class.open]="open()">
        <nav>
          @for (id of sections; track id) {
            <a [routerLink]="language.home()" [fragment]="id" (click)="open.set(false)">{{
              ui().nav[id]
            }}</a>
          }
        </nav>
        <div class="tools">
          <a
            [routerLink]="language.otherUrl()"
            [attr.hreflang]="other()"
            [attr.lang]="other()"
            (click)="open.set(false)"
            >{{ ui().otherLang }}</a
          >
          <button type="button" (click)="theme.toggle()">
            {{ theme.dark() ? ui().lightMode : ui().darkMode }}
          </button>
          <a class="cv" [href]="links.cv[language.current()]" download>{{ ui().cv }}</a>
        </div>
      </div>
    </header>
  `,
})
export class Header {
  protected readonly language = inject(Language);
  protected readonly theme = inject(Theme);
  protected readonly ui = this.language.ui;
  protected readonly links = LINKS;
  /** Menu déplié, sur téléphone et tablette. */
  protected readonly open = signal(false);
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
