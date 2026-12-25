import { Component, computed } from '@angular/core';
import { cycle, figureText } from './stage';

const PLACES = [
  { x: 48, y: 88 },
  { x: 204, y: 88 },
  { x: 48, y: 236 },
  { x: 204, y: 236 },
];

/** EduManager : quatre rôles écrivent tour à tour dans la même base Oracle. */
@Component({
  selector: 'app-roles-figure',
  template: `
    <svg class="mid" viewBox="0 0 400 400">
      <path d="M122 112L200 186L278 112M122 260L200 186L278 260" class="wire" />
      @for (place of places; track $index) {
        <g [class.lit]="$index === role()">
          <rect class="box" rx="8" width="148" height="48" [attr.x]="place.x" [attr.y]="place.y" />
          <text class="strong" [attr.x]="place.x + 74" [attr.y]="place.y + 29">
            {{ t().names[$index][0] }}
          </text>
        </g>
      }
      <g [class.lit]="saving()">
        <path class="box outlined" d="M140 168V204C140 216 260 216 260 204V168" />
        <ellipse class="box outlined" cx="200" cy="168" rx="60" ry="11" />
        <text class="strong" x="200" y="199">Oracle</text>
      </g>
      <circle class="token" r="8" [style.transform]="token()" />
      <text class="strong" x="200" y="318">{{ t().names[role()][1] }}</text>
    </svg>
  `,
})
export class RolesFigure {
  protected readonly t = figureText('edumanager');
  protected readonly places = PLACES;
  private readonly step = cycle(8, 0);
  protected readonly role = computed(() => this.step() >> 1);
  /** Une étape sur le poste, une étape dans la base. */
  protected readonly saving = computed(() => this.step() % 2 === 1);
  protected readonly token = computed(() => {
    const place = PLACES[this.role()];
    return this.saving()
      ? 'translate(200px, 168px)'
      : `translate(${place.x + 74}px, ${place.y + (this.role() < 2 ? 48 : 0)}px)`;
  });
}
