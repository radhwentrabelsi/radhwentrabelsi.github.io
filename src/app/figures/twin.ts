import { Component } from '@angular/core';
import { figureText } from './stage';

/** Pouls de Salah, le patient fictif de la démonstration, sur quatorze jours. */
const PULSE = [61, 63, 62, 61, 64, 62, 63, 62, 65, 67, 70, 72, 75, 78];
const x = (day: number) => 40 + day * 21.4;
const y = (pulse: number) => 256 - (pulse - 58) * 3.75;

/** MedTwin : la mesure sort de la normale du patient bien avant le seuil fixe. */
@Component({
  selector: 'app-twin-figure',
  template: `
    <svg viewBox="0 0 400 400">
      <text class="mid" x="200" y="84">{{ t().limit }}</text>
      <path d="M66 99H334" class="wire" stroke-dasharray="8 6" />
      <rect class="band" x="0" y="226" width="400" height="30" />
      <text class="mid" x="200" y="283">{{ t().normal }}</text>
      <polyline class="line" pathLength="1" stroke-width="5" [attr.points]="points" />
      <circle class="pop token" [attr.cx]="last.x" [attr.cy]="last.y" r="11" />
      <text class="pop end strong" [attr.x]="last.x - 20" [attr.y]="last.y - 15">
        {{ t().alert }}
      </text>
    </svg>
  `,
})
export class TwinFigure {
  protected readonly t = figureText('medtwin');
  protected readonly points = PULSE.map((pulse, day) => `${x(day)},${y(pulse)}`).join(' ');
  protected readonly last = { x: x(PULSE.length - 1), y: y(78) };
}
