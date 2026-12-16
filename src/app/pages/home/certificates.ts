import { Component, inject } from '@angular/core';
import { CERTIFICATES, Certificate } from '../../content/certificates';
import { Language } from '../../core/language';
import { Picture, Viewer } from '../../core/viewer';

@Component({
  selector: 'app-certificates',
  styleUrl: './certificates.css',
  template: `
    <h2>{{ ui().certificates.title }}</h2>
    <p class="help">{{ ui().certificates.help }}</p>
    <ul class="gallery">
      @for (c of certificates; track c.name.en) {
        <li>
          <button
            type="button"
            class="sheet"
            [class.level]="c.level"
            (click)="viewer.open(pictures, $index)"
            [attr.aria-label]="ui().viewer.open + ', ' + c.name[lang()]"
          >
            @if (c.level; as level) {
              <b>{{ level.name }}</b>
              <span>{{ level.score }}</span>
            } @else {
              <img
                [src]="c.image.src"
                [width]="c.image.width"
                [height]="c.image.height"
                alt=""
                loading="lazy"
              />
            }
          </button>
          <h4>{{ c.name[lang()] }}</h4>
          <p>{{ c.issuer }}, {{ c.date[lang()] }}</p>
          <p class="proof">{{ proof(c) }}</p>
        </li>
      }
    </ul>
  `,
})
export class Certificates {
  private readonly language = inject(Language);
  protected readonly viewer = inject(Viewer);
  protected readonly lang = this.language.current;
  protected readonly ui = this.language.ui;
  protected readonly certificates = CERTIFICATES;
  protected readonly pictures: Picture[] = CERTIFICATES.map((c) => ({
    ...c.image,
    caption: c.name,
  }));

  protected proof(certificate: Certificate): string {
    const t = this.ui().certificates;
    return certificate.id
      ? `${t[certificate.kind]}, ${t.number} ${certificate.id}`
      : t[certificate.kind];
  }
}
