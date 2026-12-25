import { Component } from '@angular/core';
import { figureText } from './stage';

/** Zéro Fuite : la réservation de la capture d'écran, et la réponse du modèle. */
@Component({
  selector: 'app-forecast-figure',
  template: `
    <svg class="mid" viewBox="0 0 400 400">
      @for (fact of t().booking; track fact; let i = $index) {
        <text class="tick" x="200" [attr.y]="86 + i * 25" [style.--i]="i">{{ fact }}</text>
      }
      <path class="track" d="M106 306A94 94 0 0 1 294 306" />
      <path class="arc" pathLength="100" d="M106 306A94 94 0 0 1 294 306" />
      <text class="strong" x="200" y="296" font-size="44">69%</text>
      <text class="strong" x="200" y="330">{{ t().risk }}</text>
    </svg>
  `,
})
export class ForecastFigure {
  protected readonly t = figureText('zero-fuite');
}
