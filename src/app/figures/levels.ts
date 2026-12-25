import { Component } from '@angular/core';
import { cycle, figureText } from './stage';

/** SkillUp : une question, une réponse par niveau, puis une tâche. */
@Component({
  selector: 'app-levels-figure',
  template: `
    <svg class="mid" viewBox="0 0 400 400">
      <path
        d="M88 66H312A10 10 0 0 1 322 76V114A10 10 0 0 1 312 124H214L200 140L186 124H88A10 10 0 0 1 78 114V76A10 10 0 0 1 88 66Z"
        class="paper"
      />
      <text class="strong" x="200" y="90">{{ t().question[0] }}</text>
      <text class="strong" x="200" y="111">{{ t().question[1] }}</text>
      @for (level of t().names; track level; let i = $index) {
        <g [class.lit]="step() === i + 1">
          <rect
            class="box"
            rx="17"
            height="34"
            [attr.x]="200 - (92 + i * 22)"
            [attr.y]="152 + i * 42"
            [attr.width]="2 * (92 + i * 22)"
          />
          <text class="strong" x="200" [attr.y]="174 + i * 42">{{ level }}</text>
        </g>
      }
      <g class="fades" [class.shown]="step() > 3">
        <circle cx="200" cy="300" r="14" />
        <path class="check" d="M193 300L198 306L208 294" />
        <text class="strong" x="200" y="338">{{ t().task }}</text>
      </g>
    </svg>
  `,
})
export class LevelsFigure {
  protected readonly t = figureText('skillup');
  protected readonly step = cycle(6, 4);
}
