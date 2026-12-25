import { Component, inject } from '@angular/core';
import { CERTIFICATES } from '../../content/certificates';
import { Language } from '../../core/language';
import { Picture, Viewer } from '../../core/viewer';

/** Tous les certificats sur un écran ; chacun s'ouvre en grand, et on passe de l'un à l'autre. */
@Component({
  selector: 'app-certificates',
  styleUrl: './certificates.css',
  template: `
    <h2>{{ ui().certificates.title }}</h2>
    <p class="help">{{ ui().certificates.help }}</p>
    @for (group of groups; track group.name.en) {
      <div class="group">
        <h3 class="sub">{{ group.name[lang()] }}</h3>
        <ul>
          @for (item of group.items; track item.image.src) {
            <li>
              <button type="button" (click)="viewer.open(pictures, group.first + $index)">
                <span class="frame">
                  <img
                    [src]="item.image.src"
                    [width]="item.image.width"
                    [height]="item.image.height"
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                  @if (item.badge; as badge) {
                    <span class="badge">{{ badge[lang()] }}</span>
                  }
                </span>
                <b>{{ item.name[lang()] }}</b>
                <span class="detail">{{ item.detail[lang()] }}</span>
              </button>
            </li>
          }
        </ul>
      </div>
    }
  `,
})
export class Certificates {
  private readonly language = inject(Language);
  protected readonly viewer = inject(Viewer);
  protected readonly lang = this.language.current;
  protected readonly ui = this.language.ui;

  /** Une seule série pour la visionneuse : elle passe d'un groupe à l'autre. */
  protected readonly pictures = CERTIFICATES.flatMap((group) => group.items).map(
    ({ image, name, detail }): Picture => ({ ...image, caption: name, detail }),
  );
  protected readonly groups = CERTIFICATES.map((group, i) => ({
    ...group,
    first: CERTIFICATES.slice(0, i).reduce((sum, { items }) => sum + items.length, 0),
  }));
}
