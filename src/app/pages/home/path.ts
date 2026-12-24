import { Component, inject } from '@angular/core';
import { ACTIVITIES, AWARDS, EVENTS, LANGUAGES, STEPS } from '../../content/profile';
import { Language } from '../../core/language';
import { Viewer } from '../../core/viewer';

@Component({
  selector: 'app-path',
  styleUrl: './path.css',
  template: `
    <h2>{{ ui().path.title }}</h2>
    <p class="intro">{{ ui().path.intro }}</p>

    <ol>
      @for (step of steps; track step.when.en) {
        <li>
          <span class="when">{{ step.when[lang()] }}</span>
          <div>
            <h3>{{ step.title[lang()] }}</h3>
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
          </div>
        </li>
      }
    </ol>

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
        <p>{{ l.name[lang()] }}, {{ l.proof[lang()] }}</p>
      }
    }

    <h3 class="sub">{{ ui().path.awards }}</h3>
    <div class="gallery">
      @for (a of awards; track a.picture.src) {
        <div>
          <button
            type="button"
            (click)="viewer.open(pictures, $index)"
            [attr.aria-label]="ui().viewer.open + ', ' + a.picture.caption[lang()]"
          >
            <img
              [src]="a.picture.src"
              [width]="a.picture.width"
              [height]="a.picture.height"
              alt=""
              loading="lazy"
            />
          </button>
          <h4>{{ a.picture.caption[lang()] }}</h4>
          <p>{{ a.text[lang()] }}</p>
        </div>
      }
    </div>

    <h3 class="sub">{{ ui().path.beyond }}</h3>
    <div class="gallery trio">
      @for (a of events; track a.picture.src) {
        <div>
          <button
            type="button"
            (click)="viewer.open(eventPictures, $index)"
            [attr.aria-label]="ui().viewer.open + ', ' + a.picture.caption[lang()]"
          >
            <img
              [src]="a.picture.src"
              [width]="a.picture.width"
              [height]="a.picture.height"
              alt=""
              loading="lazy"
            />
          </button>
          <h4>{{ a.picture.caption[lang()] }}</h4>
          <p>{{ a.text[lang()] }}</p>
        </div>
      }
    </div>
    <div class="activities">
      @for (a of activities; track a.title.en) {
        <div>
          <h4>{{ a.title[lang()] }}</h4>
          <p>{{ a.text[lang()] }}</p>
        </div>
      }
    </div>
  `,
})
export class Path {
  private readonly language = inject(Language);
  protected readonly lang = this.language.current;
  protected readonly ui = this.language.ui;
  protected readonly steps = STEPS;
  protected readonly languages = LANGUAGES;
  protected readonly activities = ACTIVITIES;
  protected readonly awards = AWARDS;
  protected readonly events = EVENTS;
  protected readonly eventPictures = EVENTS.map((e) => e.picture);
  protected readonly pictures = AWARDS.map((a) => a.picture);
  protected readonly viewer = inject(Viewer);
}
