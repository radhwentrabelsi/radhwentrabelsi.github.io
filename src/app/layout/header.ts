import {
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { LINKS } from '../content/profile';
import { Language } from '../core/language';
import { Motion } from '../core/motion';
import { SECTIONS, SectionSpy } from '../core/section-spy';
import { Theme } from '../core/theme';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  styleUrl: './header.css',
  templateUrl: './header.html',
  host: {
    '(document:click)': 'closeOutside($event)',
    '(window:resize)': 'width.set(0)',
    '(keydown.escape)': 'close()',
  },
})
export class Header {
  protected readonly language = inject(Language);
  protected readonly theme = inject(Theme);
  protected readonly motion = inject(Motion);
  protected readonly ui = this.language.ui;
  protected readonly links = LINKS;
  protected readonly sections = SECTIONS;

  /** Menu déplié, sur téléphone et tablette. */
  protected readonly open = signal(false);
  protected readonly choosing = signal(false);

  private readonly spy = inject(SectionSpy);
  /** La partie affichée ; la page d'un projet appartient à « Projets ». */
  protected readonly active = computed(() =>
    this.language.isProject() ? 'projects' : this.language.isHome() ? this.spy.current() : null,
  );

  /** La pastille qui glisse sous le nom de la partie affichée. */
  private readonly nav = viewChild.required<ElementRef<HTMLElement>>('nav');
  protected readonly left = signal(0);
  protected readonly width = signal(0);

  constructor() {
    afterRenderEffect(() => {
      this.active();
      this.ui();
      this.width();
      const link = this.nav().nativeElement.querySelector<HTMLElement>('.active');
      if (link) this.left.set(link.offsetLeft);
      this.width.set(link?.offsetWidth ?? 0);
    });
  }

  protected close(): void {
    this.open.set(false);
    this.choosing.set(false);
  }

  protected closeOutside(event: Event): void {
    if (!(event.target as Element).closest('.languages')) this.choosing.set(false);
  }
}
