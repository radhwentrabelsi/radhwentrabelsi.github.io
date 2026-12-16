import { Component, computed, inject, signal } from '@angular/core';
import { Language } from '../../core/language';
import { RECORD, RULES, Rule, transform } from '../../core/rules';

@Component({
  selector: 'app-hero',
  styleUrl: './hero.css',
  template: `
    <div class="headline">
      <h1>
        @for (line of headline().lines; track line.field + line.value) {
          <span class="line" [class.changed]="touched()"
            >{{ line.value }}
            @if (line.field) {
              <small>{{ line.field }}</small>
            }
          </span>
        }
      </h1>
      <p class="since">
        @for (part of [headline().label, headline().date]; track part) {
          <span [class.changed]="touched()">{{ part }}</span>{{ ' ' }}
        }
      </p>
    </div>

    <div class="rules">
      <p>{{ ui().hero.help }}</p>
      @for (rule of rules; track rule) {
        <button
          type="button"
          role="switch"
          [attr.aria-checked]="active().has(rule)"
          (click)="toggle(rule)"
        >
          <span class="switch" aria-hidden="true"></span>{{ ui().hero.rules[rule] }}
        </button>
      }
    </div>

    <div class="intro">
      <img src="portrait.webp" width="250" height="250" [alt]="ui().hero.portrait" />
      <div>
        <p class="lead">{{ ui().hero.intro }}</p>
        <p class="goal">{{ ui().hero.goal }}</p>
      </div>
    </div>
  `,
})
export class Hero {
  private readonly language = inject(Language);
  protected readonly ui = this.language.ui;
  protected readonly rules = RULES;

  protected readonly active = signal<ReadonlySet<Rule>>(new Set(RULES));
  protected readonly touched = signal(false);
  protected readonly headline = computed(() =>
    transform(RECORD, this.active(), this.language.current()),
  );

  protected toggle(rule: Rule): void {
    this.touched.set(true);
    this.active.update((active) => {
      const next = new Set(active);
      if (!next.delete(rule)) next.add(rule);
      return next;
    });
  }
}
