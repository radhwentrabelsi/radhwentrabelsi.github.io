import { Component, computed } from '@angular/core';
import { cycle, figureText } from './stage';

/** Data Transformer : une donnée passe par quatre règles ; ce qui change est surligné. */
@Component({
  selector: 'app-rules-figure',
  template: `
    <svg viewBox="0 0 400 400">
      @for (rule of t().names; track rule; let i = $index) {
        <g class="mid" [class.lit]="i === done() - 1">
          <rect class="box" x="72" [attr.y]="58 + i * 38" width="256" height="32" rx="8" />
          <text class="strong" x="200" [attr.y]="79 + i * 38">{{ rule }}</text>
        </g>
      }
      @for (field of record(); track $index) {
        <text class="end" x="140" [attr.y]="248 + $index * 27">{{ field[0] }}:</text>
        <text class="strong" [class.marked]="field[2]" x="156" [attr.y]="248 + $index * 27">
          {{ field[1] }}
        </text>
      }
    </svg>
  `,
})
export class RulesFigure {
  protected readonly t = figureText('data-transformer');
  private readonly step = cycle(7, 4);
  /** Nombre de règles déjà appliquées. */
  protected readonly done = computed(() => Math.min(4, this.step()));

  /** L'état de la donnée après chaque règle : champ, valeur, et s'il vient de changer. */
  protected readonly record = computed((): [string, string, boolean][] => {
    const { since, name, date } = this.t();
    return (
      [
        [
          ['prenom', 'Radhwen', false],
          ['nom', 'Trabelsi', false],
          ['debut', '2024-09-01', false],
        ],
        [
          ['prenom', 'Radhwen', false],
          ['nom', 'Trabelsi', false],
          [since, '2024-09-01', true],
        ],
        [
          [name, 'Radhwen Trabelsi', true],
          [since, '2024-09-01', false],
        ],
        [
          [name, 'Radhwen TRABELSI', true],
          [since, '2024-09-01', false],
        ],
        [
          [name, 'Radhwen TRABELSI', false],
          [since, date, true],
        ],
      ] satisfies [string, string, boolean][][]
    )[this.done()];
  });
}
