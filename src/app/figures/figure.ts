import { Component, computed, inject, input } from '@angular/core';
import { Language } from '../core/language';
import { FigureName } from '../content/types';

/** Le schéma d'un projet, dessiné en HTML à partir de ses vraies données. */
@Component({
  selector: 'app-figure',
  styleUrl: './figure.css',
  template: `
    @switch (name()) {
      @case ('f1') {
        <p class="caption">{{ t().f1Title }}</p>
        <dl class="bars">
          @for (m of models(); track m.label; let last = $last) {
            <dt [class.best]="last">{{ m.label }}</dt>
            <dd [class.best]="last">
              <span class="track"><span class="bar" [style.width.%]="m.f1 * 100"></span></span>
              <span class="value">{{ format(m.f1) }}</span>
            </dd>
          }
        </dl>
      }
      @case ('services') {
        <div class="stack centered">
          <div class="box outline">{{ t().react }}</div>
          <div class="box solid">{{ t().gateway }}</div>
          <div class="services">
            @for (s of t().services; track s; let i = $index) {
              <div class="service">
                <div class="box paper">{{ s }}</div>
                <div class="db">{{ databases[i] }}</div>
              </div>
            }
          </div>
        </div>
      }
      @case ('rules') {
        <div class="stack">
          <div class="box paper row">
            <span>{{ t().input }}</span><span>nom: Trabelsi, debut: 2024-09-01</span>
          </div>
          <div class="chain">
            @for (r of rules(); track r[0]) {
              <div class="row">
                <span>{{ r[0] }}</span><span>{{ r[1] }}</span>
              </div>
            }
          </div>
          <div class="box solid row">
            <span>{{ t().output }}</span><span>Radhwen TRABELSI, {{ t().date[1] }}</span>
          </div>
        </div>
      }
      @case ('roles') {
        <div class="roles">
          @for (r of t().roles; track r[0]) {
            <div class="box paper">
              <b>{{ r[0] }}</b><br />{{ r[1] }}
            </div>
          }
          <div class="oracle">{{ t().oracle }}</div>
        </div>
      }
      @case ('deadlines') {
        <p class="caption">{{ t().deadlines }}</p>
        <dl class="bars">
          @for (d of deadlines; track d; let i = $index) {
            <dt>{{ t().severities[i] }}</dt>
            <dd class="best">
              <span class="track"><span class="bar" [style.width.%]="(d / 180) * 100"></span></span>
              <span class="value">{{ d }}</span>
            </dd>
          }
        </dl>
        <p class="note">{{ t().halved }}</p>
      }
      @case ('levels') {
        <div class="stack centered">
          <div class="box paper">{{ t().question }}</div>
          <div class="levels">
            @for (l of t().levels; track l) {
              <div class="box outline">{{ l }}</div>
            }
          </div>
          <div class="box solid">{{ t().task }}</div>
        </div>
      }
      @case ('invoice') {
        <p class="caption">{{ t().sale }}</p>
        <div class="stack">
          <div class="box paper lines">
            @for (line of t().invoice; track line[0]) {
              <div class="row">
                <span>{{ line[0] }}</span><span class="amount">{{ line[1] }}</span>
              </div>
            }
          </div>
          <div class="box solid row">
            <span>{{ t().total[0] }}</span><span class="amount">{{ t().total[1] }}</span>
          </div>
        </div>
      }
      @case ('approval') {
        <div class="stack">
          @for (step of t().approval; track step[0]) {
            <div class="box paper row">
              <b>{{ step[0] }}</b><span>{{ step[1] }}</span>
            </div>
          }
          <div class="box solid row">
            <b>{{ t().published[0] }}</b><span>{{ t().published[1] }}</span>
          </div>
        </div>
      }
      @case ('twin') {
        <p class="caption">{{ t().twinTitle }}</p>
        <svg class="twin" viewBox="0 0 300 140" aria-hidden="true">
          <rect x="0" [attr.y]="y(66)" width="300" [attr.height]="y(58) - y(66)" class="band" />
          <line x1="0" x2="300" [attr.y1]="y(100)" [attr.y2]="y(100)" class="limit" />
          <polyline [attr.points]="pulsePoints" class="pulse" />
          <circle [attr.cx]="x(13)" [attr.cy]="y(78)" r="6" class="today" />
        </svg>
        <ul class="legend">
          @for (l of t().twinLegend; track l; let i = $index) {
            <li><span class="key" [class]="'key k' + i"></span>{{ l }}</li>
          }
        </ul>
      }
    }
  `,
})
export class Figure {
  readonly name = input.required<FigureName>();

  private readonly language = inject(Language);
  protected readonly t = computed(() => this.language.ui().figures);

  protected readonly databases = ['MySQL', 'Postgres', 'MongoDB', 'MySQL'];
  protected readonly deadlines = [180, 90, 30, 7];
  /** Pouls de Salah, le patient fictif de la démonstration de MedTwin. */
  protected readonly pulse = [61, 63, 62, 61, 64, 62, 63, 62, 65, 67, 70, 72, 75, 78];
  protected x(i: number) {
    return 10 + i * 21;
  }
  protected y(v: number) {
    return 130 - (v - 50) * 2.1;
  }
  protected readonly pulsePoints = this.pulse.map((v, i) => `${this.x(i)},${this.y(v)}`).join(' ');

  protected readonly models = computed(() => [
    { label: this.t().naive, f1: 0 },
    { label: 'Naive Bayes', f1: 0.584 },
    { label: 'KNN', f1: 0.644 },
    { label: this.t().forest, f1: 0.647 },
    { label: this.t().logistic, f1: 0.672 },
  ]);

  protected readonly rules = computed(() => {
    const t = this.t();
    return [t.rename, t.concat, t.upper, t.date];
  });

  protected format(value: number): string {
    return value.toLocaleString(this.language.current(), { maximumFractionDigits: 3 });
  }
}
