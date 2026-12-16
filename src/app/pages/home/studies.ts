import { Component, inject } from '@angular/core';
import { FIELDS, credits } from '../../content/studies';
import { Language } from '../../core/language';

@Component({
  selector: 'app-studies',
  styleUrl: './studies.css',
  template: `
    <h2>{{ ui().studies.title }}</h2>
    <p class="intro">{{ ui().studies.intro }}</p>
    <dl>
      @for (field of fields; track field.name.en) {
        <div>
          <dt>{{ field.name[lang()] }}</dt>
          <dd>
            <span class="bar" [style.width.%]="(field.ects / largest) * 100"></span>
            <span class="ects">{{ field.ects }} ECTS</span>
            <ul>
              @for (course of field.courses; track course.name.en) {
                <li [class.current]="course.semester > 4">{{ course.name[lang()] }}</li>
              }
            </ul>
          </dd>
        </div>
      }
    </dl>
    <p class="note">{{ ui().studies.note }}</p>
  `,
})
export class Studies {
  private readonly language = inject(Language);
  protected readonly lang = this.language.current;
  protected readonly ui = this.language.ui;
  protected readonly fields = FIELDS.map((field) => ({ ...field, ects: credits(field.courses) }));
  protected readonly largest = Math.max(...this.fields.map((field) => field.ects));
}
