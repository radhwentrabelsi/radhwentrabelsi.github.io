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

    <h3 class="part">{{ ui().path.languages }}</h3>
    <p class="scale">{{ ui().path.native }} {{ ui().path.scale }}</p>
    <div class="languages">
      @for (l of languages; track l.name.en) {
        <div>
          <h4>{{ l.name[lang()] }}</h4>
          <dl>
            @for (level of l.levels; track $index) {
              <div>
                <dt>{{ ui().path.skills[$index] }}</dt>
                <dd>{{ level }}</dd>
              </div>
            }
          </dl>
          @if (l.proof) {
            <p>{{ l.proof[lang()] }}</p>
          }
        </div>
      }
    </div>

    <h3 class="part">{{ ui().path.awards }}</h3>
    <div class="awards">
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

    <h3 class="part">{{ ui().path.beyond }}</h3>
    <div class="awards">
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
