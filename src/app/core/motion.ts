import { DOCUMENT, Injectable, afterNextRender, inject, signal } from '@angular/core';
import { save } from './storage';

/** Durée d'une étape des schémas animés, en millisecondes. */
const BEAT = 1200;

/** Animations du site : coupées si le système le demande, ou avec le bouton pause. */
@Injectable({ providedIn: 'root' })
export class Motion {
  private readonly document = inject(DOCUMENT);

  /** Faux pendant le prérendu : rien ne bouge avant l'affichage dans le navigateur. */
  readonly on = signal(false);
  /** Compteur commun à tous les schémas : une étape à chaque battement. */
  readonly step = signal(0);

  constructor() {
    afterNextRender(() => {
      // index.html a lu le choix du visiteur et le réglage du système.
      this.on.set(this.document.documentElement.dataset['motion'] !== 'off');
      setInterval(() => {
        if (this.on() && !this.document.hidden) this.step.update((n) => n + 1);
      }, BEAT);
    });
  }

  toggle(): void {
    const motion = this.on() ? 'off' : 'on';
    this.document.documentElement.dataset['motion'] = motion;
    this.on.set(motion === 'on');
    save('motion', motion);
  }
}
