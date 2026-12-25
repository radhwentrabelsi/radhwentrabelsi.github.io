import { Component, inject } from '@angular/core';
import { PROJECTS } from '../../content/projects';
import { SKILLS, TOOLKIT } from '../../content/skills';
import { Language } from '../../core/language';
import { Planet } from '../../motion/planet';

@Component({
  selector: 'app-skills',
  imports: [Planet],
  styleUrl: './skills.css',
  template: `
    <h2>{{ ui().skills.title }}</h2>
    <p class="help">{{ ui().skills.help }}</p>

    <div class="scroll" tabindex="0" role="region" [attr.aria-label]="ui().skills.title">
      <table>
        <thead>
          <tr>
            <th scope="col">
              <span class="sr">{{ ui().skills.skill }}</span>
            </th>
            @for (p of projects; track p.slug) {
              <th scope="col">
                <a [href]="p.code">{{ p.name }}</a>
              </th>
            }
          </tr>
        </thead>
        <tbody>
          @for (skill of skills; track skill.name.en) {
            <tr>
              <th scope="row">{{ skill.name[lang()] }}</th>
              @for (p of projects; track p.slug) {
                @if (skill.projects.includes(p.slug)) {
                  <td [attr.data-hue]="p.hue">
                    <app-planet /><span class="project">{{ p.name }}</span>
                  </td>
                } @else {
                  <td class="none"></td>
                }
              }
            </tr>
          }
        </tbody>
      </table>
    </div>

    <h3 class="sub">{{ ui().skills.all }}</h3>
    <dl>
      @for (group of toolkit; track group.name.en) {
        <div>
          <dt>{{ group.name[lang()] }}</dt>
          <dd>{{ group.items[lang()] }}</dd>
        </div>
      }
    </dl>
  `,
})
export class Skills {
  private readonly language = inject(Language);
  protected readonly lang = this.language.current;
  protected readonly ui = this.language.ui;
  protected readonly projects = PROJECTS;
  protected readonly skills = SKILLS;
  protected readonly toolkit = TOOLKIT;
}
