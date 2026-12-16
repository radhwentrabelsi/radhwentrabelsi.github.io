import { DOCUMENT, Injectable, afterNextRender, inject, signal } from '@angular/core';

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
    this.dark.update((d) => !d);
    const theme = this.dark() ? 'dark' : 'light';
    this.root.dataset['theme'] = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Stockage indisponible (navigation privée) : le choix vaut pour cette visite.
    }
  }
}
