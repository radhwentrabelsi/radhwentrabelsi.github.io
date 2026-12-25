import { DOCUMENT, Injectable, afterNextRender, inject, signal } from '@angular/core';

/** Les parties de l'accueil, dans l'ordre de la page et du menu. */
export const SECTIONS = [
  'projects',
  'certificates',
  'skills',
  'studies',
  'path',
  'contact',
] as const;

export type Section = (typeof SECTIONS)[number];

/** La partie lue est la dernière dont le haut a passé la ligne de lecture ; tout en bas, c'est la dernière. */
export function readingSection(
  tops: readonly { id: Section; top: number }[],
  line: number,
  atEnd: boolean,
): Section | null {
  return (atEnd ? tops : tops.filter(({ top }) => top <= line)).at(-1)?.id ?? null;
}

/** Suit le défilement pour mettre en avant, dans le menu, le nom de la partie affichée. */
@Injectable({ providedIn: 'root' })
export class SectionSpy {
  private readonly document = inject(DOCUMENT);
  readonly current = signal<Section | null>(null);

  constructor() {
    afterNextRender(() => {
      let frame = 0;
      const later = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => this.update());
      };
      addEventListener('scroll', later, { passive: true });
      addEventListener('resize', later);
      later();
    });
  }

  private update(): void {
    const tops = SECTIONS.flatMap((id) => {
      const section = this.document.getElementById(id);
      return section ? [{ id, top: section.getBoundingClientRect().top }] : [];
    });
    const page = this.document.documentElement;
    const atEnd = scrollY > 0 && innerHeight + scrollY >= page.scrollHeight - 4;
    this.current.set(readingSection(tops, innerHeight * 0.4, atEnd));
  }
}
