import { Component } from '@angular/core';
import { cycle, figureText } from './stage';

/** TechShop : le prix payé est découpé en prix net, TVA et timbre fiscal. */
@Component({
  selector: 'app-invoice-figure',
  template: `
    <svg viewBox="0 0 400 400">
      <text class="mid" x="200" y="80">{{ t().sale[0] }}</text>
      <text class="mid strong" x="200" y="103">{{ t().sale[1] }}</text>
      <rect x="56" y="124" width="288" height="112" rx="10" class="paper" />
      @for (line of t().lines; track line[0]; let i = $index) {
        <g class="fades" [class.shown]="step() > i">
          <text x="74" [attr.y]="153 + i * 32">{{ line[0] }}</text>
          <text class="end strong" x="326" [attr.y]="153 + i * 32">{{ line[1] }}</text>
        </g>
      }
      <g [class.lit]="step() > 3">
        <rect class="box" x="56" y="246" width="288" height="42" rx="10" />
        <text class="strong" x="74" y="272">{{ t().total[0] }}</text>
        <text class="end strong" x="326" y="272">{{ t().total[1] }}</text>
      </g>
    </svg>
  `,
})
export class InvoiceFigure {
  protected readonly t = figureText('techshop');
  protected readonly step = cycle(7, 4);
}
