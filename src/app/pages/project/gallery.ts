import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { Ui } from '../../content/ui';
import { Language } from '../../core/language';
import { Picture, Viewer } from '../../core/viewer';
import { Figure } from '../../figures/figure';
import { Planet } from '../../motion/planet';

/** Les captures d'un projet, puis son schéma animé ; une vignette choisit ce qui est montré en grand. */
@Component({
  selector: 'app-gallery',
  imports: [Figure, Planet],
  styleUrl: './gallery.css',
  template: `
    <div class="stage">
      @if (shot(); as s) {
        <button
          type="button"
          [attr.aria-label]="ui().viewer.open + ', ' + s.caption[lang()]"
          (click)="viewer.open(shots(), index())"
        >
          <img [src]="s.src" [width]="s.width" [height]="s.height" alt="" />
        </button>
      } @else {
        <div class="world" role="img" [attr.aria-label]="diagram()">
          <app-figure [slug]="slug()" aria-hidden="true" />
        </div>
      }
    </div>
    <p>{{ shot()?.caption?.[lang()] ?? diagram() }}</p>
    @if (shots().length) {
      <ul [attr.aria-label]="ui().project.screens">
        @for (s of shots(); track s.src; let i = $index) {
          <li>
            <button
              type="button"
              [attr.aria-label]="s.caption[lang()]"
              [attr.aria-pressed]="i === index()"
              (click)="index.set(i)"
            >
              <img [src]="s.src" [width]="s.width" [height]="s.height" alt="" />
            </button>
          </li>
        }
        <li>
          <button
            type="button"
            [attr.aria-label]="ui().project.diagram"
            [title]="ui().project.diagram"
            [attr.aria-pressed]="!shot()"
            (click)="index.set(shots().length)"
          >
            <app-planet />
          </button>
        </li>
      </ul>
      <p class="note">{{ ui().project.note }}</p>
    }
  `,
})
export class Gallery {
  readonly slug = input.required<string>();
  readonly shots = input.required<Picture[]>();

  protected readonly viewer = inject(Viewer);
  private readonly language = inject(Language);
  protected readonly lang = this.language.current;
  protected readonly ui = this.language.ui;

  /** La vignette choisie ; un nouveau projet repart de la première. */
  protected readonly index = linkedSignal<string, number>({
    source: this.slug,
    computation: () => 0,
  });
  /** Après la dernière capture vient le schéma. */
  protected readonly shot = computed((): Picture | undefined => this.shots()[this.index()]);
  protected readonly diagram = computed(
    () => this.ui().figures[this.slug() as keyof Ui['figures']].alt,
  );
}
