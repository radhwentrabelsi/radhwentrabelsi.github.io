import { Component, inject } from '@angular/core';
import { LINKS } from '../../content/profile';
import { FIELDS, credits } from '../../content/studies';
import { Hue } from '../../content/types';
import { Language } from '../../core/language';
import { Planet } from '../../motion/planet';

const HUES: Hue[] = ['blue', 'amber', 'mint', 'orchid', 'sky', 'peach', 'olive'];

/** Un domaine par planète : sa surface suit le nombre de crédits. */
@Component({
  selector: 'app-studies',
  imports: [Planet],
  styleUrl: './studies.css',
  template: `
    <h2>{{ ui().studies.title }}</h2>
    <p class="help">{{ ui().studies.intro }}</p>
    <ul class="fields">
      @for (field of fields; track field.name.en) {
        <li [attr.data-hue]="field.hue">
          <app-planet [style.--size]="field.size" />
          <div>
            <h3>{{ field.name[lang()] }}</h3>
            <p class="ects">{{ field.ects }} ECTS</p>
            <ul class="courses">
              @for (course of field.courses; track course.name.en) {
                <li [class.current]="course.semester > 4">{{ course.name[lang()] }}</li>
              }
            </ul>
          </div>
        </li>
      }
      <li class="note">
        <p>
          {{ ui().studies.note }}<br /><a [href]="plan[lang()]">{{ ui().studies.plan }}</a>
        </p>
      </li>
    </ul>
  `,
})
export class Studies {
  private readonly language = inject(Language);
  protected readonly lang = this.language.current;
  protected readonly ui = this.language.ui;
  protected readonly plan = LINKS.plan;
  protected readonly fields = FIELDS.map((field, i) => {
    const ects = credits(field.courses);
    // Quarante crédits remplissent la place prévue ; la surface, pas le diamètre, suit le nombre.
    return { ...field, ects, hue: HUES[i], size: Math.sqrt(ects / 40).toFixed(3) };
  });
}
