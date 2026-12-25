import { Component, computed } from '@angular/core';
import { cycle, figureText } from './stage';

/** IIT Clubs : rien n'est publié sans l'accord d'un administrateur. */
@Component({
  selector: 'app-approval-figure',
  template: `
    <svg class="mid" viewBox="0 0 400 400">
      <path d="M200 90V270" class="wire" />
      @for (step of t().steps; track step[0]; let i = $index) {
        <g [class.lit]="i === at()">
          <rect class="box" x="68" [attr.y]="66 + i * 78" width="264" height="58" rx="10" />
          <text class="strong" x="200" [attr.y]="91 + i * 78">{{ step[0] }}</text>
          <text class="small" x="200" [attr.y]="111 + i * 78">{{ step[1] }}</text>
        </g>
      }
      <circle class="token" r="8" [style.transform]="token()" />
    </svg>
  `,
})
export class ApprovalFigure {
  protected readonly t = figureText('iit-clubs');
  private readonly step = cycle(5, 2);
  protected readonly at = computed(() => Math.min(2, this.step()));
  protected readonly token = computed(() => `translate(332px, ${95 + this.at() * 78}px)`);
}
