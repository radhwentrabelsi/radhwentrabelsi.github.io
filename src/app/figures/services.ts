import { Component, computed } from '@angular/core';
import { cycle, figureText } from './stage';

/** Cases du schéma, dans l'ordre : interface, gateway, puis les quatre services. */
const BOXES = [
  { x: 76, y: 56, width: 248, height: 36, database: '' },
  { x: 52, y: 102, width: 296, height: 36, database: '' },
  { x: 48, y: 148, width: 148, height: 52, database: 'MySQL' },
  { x: 204, y: 148, width: 148, height: 52, database: 'PostgreSQL' },
  { x: 48, y: 208, width: 148, height: 52, database: 'MongoDB' },
  { x: 204, y: 208, width: 148, height: 52, database: 'MySQL' },
];
/** Trajet d'une réservation : la case visitée à chaque étape. */
const TRIP = [0, 1, 4, 2, 3, 4, 0, 5];

/** MediBook : une réservation traverse les services, chacun avec sa base. */
@Component({
  selector: 'app-services-figure',
  template: `
    <svg class="mid" viewBox="0 0 400 400">
      @for (box of boxes(); track $index) {
        <g [class.lit]="$index === at()">
          <rect
            class="box"
            rx="8"
            [attr.x]="box.x"
            [attr.y]="box.y"
            [attr.width]="box.width"
            [attr.height]="box.height"
          />
          <text
            class="strong"
            [attr.x]="box.x + box.width / 2"
            [attr.y]="box.y + (box.database ? 22 : 23)"
          >
            {{ box.name }}
          </text>
          <text class="small" [attr.x]="box.x + box.width / 2" [attr.y]="box.y + 40">
            {{ box.database }}
          </text>
        </g>
      }
      <circle class="token" r="8" [style.transform]="token()" />
      <text class="strong" x="200" y="293">{{ t().trip[step()] }}</text>
    </svg>
  `,
})
export class ServicesFigure {
  protected readonly t = figureText('medibook');
  protected readonly step = cycle(TRIP.length, 6);
  protected readonly at = computed(() => TRIP[this.step()]);
  protected readonly boxes = computed(() => {
    const { react, gateway, names } = this.t();
    return [react, gateway, ...names].map((name, i) => ({ name, ...BOXES[i] }));
  });
  protected readonly token = computed(() => {
    const box = BOXES[this.at()];
    return `translate(${box.x + box.width - 6}px, ${box.y + 4}px)`;
  });
}
