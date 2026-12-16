import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../../content/projects';
import { Language } from '../../core/language';
import { Figure } from '../../figures/figure';

@Component({
  selector: 'app-project-list',
  imports: [RouterLink, Figure],
  styleUrl: './project-list.css',
  template: `
    <h2>{{ ui().projects.title }}</h2>

    <div class="plates">
      @for (p of featured; track p.slug) {
        <article
          class="plate"
          [attr.data-hue]="p.hue"
          [style.view-transition-name]="'plate-' + p.slug"
        >
          <div class="text">
            <h3>{{ p.name }}</h3>
            <p class="pitch">{{ p.pitch[lang()] }}</p>
            <p class="detail">{{ p.detail[lang()] }}</p>
            <p class="links">
              <a
                [routerLink]="language.projectUrl(p.slug)"
                [attr.aria-label]="ui().projects.read + ', ' + p.name"
                >{{ ui().projects.read }}</a
              >
              @if (p.demo) {
                <a [href]="p.demo">{{ ui().projects.demo }}</a>
              } @else {
                <a [href]="p.code" [attr.aria-label]="ui().projects.code + ', ' + p.name">{{
                  ui().projects.code
                }}</a>
              }
            </p>
          </div>
          <app-figure [name]="p.figure!" />
        </article>
      }
    </div>

    <div class="others">
      @for (p of others; track p.slug) {
        <article>
          <h3>{{ p.name }}</h3>
          <p>{{ p.pitch[lang()] }}</p>
          <a
            [routerLink]="language.projectUrl(p.slug)"
            [attr.aria-label]="ui().projects.read + ', ' + p.name"
            >{{ ui().projects.read }}</a
          >
        </article>
      }
    </div>
  `,
})
export class ProjectList {
  protected readonly language = inject(Language);
  protected readonly lang = this.language.current;
  protected readonly ui = this.language.ui;
  protected readonly featured = PROJECTS.filter((p) => p.figure);
  protected readonly others = PROJECTS.filter((p) => !p.figure);
}
