import { NgTemplateOutlet } from '@angular/common';
import { Component, inject } from '@angular/core';
import { EDUCATION, LANGUAGES, WORK } from '../../content/profile';
import { Language } from '../../core/language';

@Component({
  selector: 'app-path',
  imports: [NgTemplateOutlet],
  styleUrl: './path.css',
  template: `
    <h2>{{ ui().path.title }}</h2>
    <p class="help">{{ ui().path.intro }}</p>

    <div class="columns">
      <div>
        <h3 class="sub">{{ ui().path.work }}</h3>
        <ng-container [ngTemplateOutlet]="list" [ngTemplateOutletContext]="{ $implicit: work }" />
      </div>
      <div>
        <h3 class="sub">{{ ui().path.education }}</h3>
        <ng-container
          [ngTemplateOutlet]="list"
          [ngTemplateOutletContext]="{ $implicit: education }"
        />

        <h3 class="sub">{{ ui().path.languages }}</h3>
        <p class="scale">{{ ui().path.native }} {{ ui().path.scale }}</p>
        <table>
          <thead>
            <tr>
              <th scope="col">
                <span class="sr">{{ ui().path.languages }}</span>
              </th>
              @for (l of languages; track l.name.en) {
                <th scope="col">{{ l.name[lang()] }}</th>
              }
            </tr>
          </thead>
          <tbody>
            @for (skill of ui().path.skills; track $index; let i = $index) {
              <tr>
                <th scope="row">{{ skill }}</th>
                @for (l of languages; track l.name.en) {
                  <td>{{ l.levels[i] }}</td>
                }
              </tr>
            }
          </tbody>
        </table>
        @for (l of languages; track l.name.en) {
          @if (l.proof) {
            <p class="scale">{{ l.name[lang()] }}, {{ l.proof[lang()] }}</p>
          }
        }
      </div>
    </div>

    <ng-template #list let-steps>
      <ol>
        @for (step of steps; track step.title.en) {
          <li>
            <p class="when">{{ step.when[lang()] }}</p>
            <h4>{{ step.title[lang()] }}</h4>
            @if (step.text) {
              <p>{{ step.text[lang()] }}</p>
            }
            @if (step.points.length) {
              <ul>
                @for (point of step.points; track point.en) {
                  <li>{{ point[lang()] }}</li>
                }
              </ul>
            }
          </li>
        }
      </ol>
    </ng-template>
  `,
})
export class Path {
  private readonly language = inject(Language);
  protected readonly lang = this.language.current;
  protected readonly ui = this.language.ui;
  protected readonly work = WORK;
  protected readonly education = EDUCATION;
  protected readonly languages = LANGUAGES;
}
