import { Injectable, computed, signal } from '@angular/core';
import { Text } from '../content/text';

export interface Picture {
  src: string;
  width: number;
  height: number;
  caption: Text;
  /** Une deuxième ligne sous le titre : qui, quand, quoi. */
  detail?: Text;
}

/** L'image ouverte en grand, et la série à laquelle elle appartient. */
@Injectable({ providedIn: 'root' })
export class Viewer {
  readonly pictures = signal<readonly Picture[]>([]);
  readonly index = signal(0);
  readonly current = computed(() => this.pictures()[this.index()]);

  open(pictures: readonly Picture[], index: number): void {
    this.pictures.set(pictures);
    this.index.set(index);
  }

  close(): void {
    this.pictures.set([]);
  }

  /** Avance ou recule ; après la dernière image, revient à la première. */
  move(step: number): void {
    const count = this.pictures().length;
    if (count) this.index.update((i) => (i + step + count) % count);
  }
}
