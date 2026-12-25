import { DOCUMENT, Injectable, afterNextRender, inject, signal } from '@angular/core';
import { save } from './storage';

/** Mode clair ou sombre : celui du système au départ, puis le choix du visiteur. */
@Injectable({ providedIn: 'root' })
export class Theme {
  private readonly root = inject(DOCUMENT).documentElement;
  readonly dark = signal(false);

  constructor() {
    // index.html a déjà posé data-theme avant l'affichage, pour éviter un flash.
    afterNextRender(() => this.dark.set(this.root.dataset['theme'] === 'dark'));
  }

  toggle(): void {
    const theme = this.dark() ? 'light' : 'dark';
    this.root.dataset['theme'] = theme;
    this.dark.set(theme === 'dark');
    save('theme', theme);
  }
}
