import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../../content/projects';
import { Language } from '../../core/language';
import { Figure } from '../../figures/figure';

/** Une planète par projet, avec son fonctionnement animé ; toute la carte mène à l'étude de cas. */
@Component({
  selector: 'app-project-list',
  imports: [RouterLink, Figure],
  styleUrl: './project-list.css',
  template: `
    <h2>{{ ui().projects.title }}</h2>
    <div class="planets">
      @for (project of projects; track project.slug) {
        <article [attr.data-hue]="project.hue" [style.--i]="$index">
          <div class="world" aria-hidden="true">
            <i class="moon" [attr.data-hue]="projects[($index + 4) % projects.length].hue"></i>
            <app-figure
              [slug]="project.slug"
              [style.view-transition-name]="'planet-' + project.slug"
            />
          </div>
          <h3>
            <a [routerLink]="language.projectUrl(project.slug)">{{ project.name }}</a>
          </h3>
          <p>{{ project.pitch[lang()] }}</p>
          <p class="detail">{{ project.detail[lang()] }}</p>
          <p class="links">
            <span aria-hidden="true">{{ ui().projects.read }}</span>
            @if (project.demo) {
              <a [href]="project.demo">{{ ui().projects.demo }}</a>
            } @else {
              <a
                [href]="project.code"
                [attr.aria-label]="ui().projects.code + ', ' + project.name"
                >{{ ui().projects.code }}</a
              >
            }
          </p>
        </article>
      }
    </div>
  `,
})
export class ProjectList {
  protected readonly language = inject(Language);
  protected readonly lang = this.language.current;
  protected readonly ui = this.language.ui;
  protected readonly projects = PROJECTS;
}
