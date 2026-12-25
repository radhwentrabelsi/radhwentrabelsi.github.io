import { Component, computed } from '@angular/core';
import { cycle, figureText } from './stage';

/** Jours accordés pour corriger une faille, de la gravité faible à la critique. */
const DAYS = [180, 90, 30, 7];

/** VulnTrack : plus la faille est grave, plus le délai est court ; aucune étape ne se saute. */
@Component({
  selector: 'app-deadlines-figure',
  template: `
    <svg viewBox="0 0 400 400">
      <text class="mid strong" x="200" y="86">{{ t().title }}</text>
      @for (days of deadlines; track days; let i = $index) {
        <g class="fades" [class.shown]="i === severity()">
          <text class="end" x="148" [attr.y]="123 + i * 31">{{ t().names[i] }}</text>
          <rect x="160" [attr.y]="109 + i * 31" [attr.width]="days * 0.78" height="19" rx="4" />
          <text class="strong" [attr.x]="170 + days * 0.78" [attr.y]="123 + i * 31">
            {{ days }}
          </text>
        </g>
      }
      <path d="M100 266H300" class="wire" />
      @for (state of t().states; track state; let i = $index) {
        <circle class="box outlined" [attr.cx]="100 + i * 100" cy="266" r="11" />
        <text class="mid small" [class.strong]="i === progress()" [attr.x]="100 + i * 100" y="298">
          {{ state }}
        </text>
      }
      <circle class="token" r="8" [style.transform]="token()" />
    </svg>
  `,
})
export class DeadlinesFigure {
  protected readonly t = figureText('vulntrack');
  protected readonly deadlines = DAYS;
  private readonly step = cycle(12, 11);
  protected readonly severity = computed(() => Math.floor(this.step() / 3));
  /** Ouverte, en cours, puis corrigée. */
  protected readonly progress = computed(() => this.step() % 3);
  protected readonly token = computed(() => `translate(${100 + this.progress() * 100}px, 266px)`);
}
