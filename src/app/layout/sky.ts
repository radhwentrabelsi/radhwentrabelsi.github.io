import { Component, ElementRef, afterNextRender, effect, inject, viewChild } from '@angular/core';
import { Motion } from '../core/motion';
import { Theme } from '../core/theme';

/** Le fond de toutes les pages : étoiles et deux planètes lointaines qui dérivent. */
@Component({
  selector: 'app-sky',
  styleUrl: './sky.css',
  host: {
    'aria-hidden': 'true',
    '(window:resize)': 'paint()',
    '(window:pointermove)': 'look($event)',
  },
  template: `
    <canvas #canvas></canvas>
    @for (star of twinkles; track $index) {
      <i
        class="twinkle"
        [style.left.%]="star.x"
        [style.top.%]="star.y"
        [style.animation-delay.s]="star.delay"
      ></i>
    }
    <svg class="far one" viewBox="0 0 600 600">
      <circle class="body" cx="300" cy="300" r="250" />
      <path class="shade" d="M477 123A250 250 0 0 1 123 477A262 262 0 0 0 477 123Z" />
      <ellipse class="spot" cx="205" cy="250" rx="58" ry="40" />
      <ellipse class="spot" cx="330" cy="395" rx="40" ry="26" />
      <ellipse class="ring" cx="300" cy="300" rx="340" ry="66" transform="rotate(-18 300 300)" />
    </svg>
    <svg class="far two" viewBox="0 0 260 260">
      <circle class="body" cx="130" cy="130" r="118" />
      <path class="shade" d="M213 47A118 118 0 0 1 47 213A124 124 0 0 0 213 47Z" />
      <circle class="spot" cx="98" cy="96" r="20" />
      <circle class="spot" cx="150" cy="158" r="13" />
    </svg>
  `,
})
export class Sky {
  private readonly motion = inject(Motion);
  private readonly theme = inject(Theme);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  protected readonly twinkles = Array.from({ length: 12 }, (_, i) => ({
    x: (i * 37 + 6) % 97,
    y: (i * 23 + 4) % 94,
    delay: i * -0.7,
  }));

  constructor() {
    afterNextRender(() => this.paint());
    effect(() => {
      this.theme.dark();
      if (typeof window !== 'undefined') this.paint();
    });
  }

  /** Les étoiles sont dessinées une seule fois par taille de fenêtre et par mode. */
  protected paint(): void {
    const canvas = this.canvas().nativeElement;
    const width = (canvas.width = innerWidth + 40);
    const height = (canvas.height = innerHeight + 40);
    const pen = canvas.getContext('2d');
    if (!pen) return;
    // Suite pseudo-aléatoire : le ciel est le même à chaque visite.
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    pen.fillStyle = getComputedStyle(canvas).getPropertyValue('--star');
    for (let i = 0; i < (width * height) / 11000; i++) {
      pen.globalAlpha = 0.18 + random() * 0.5;
      pen.beginPath();
      pen.arc(random() * width, random() * height, 0.5 + random() * random() * 1.5, 0, 7);
      pen.fill();
    }
  }

  /** Les étoiles suivent un peu le pointeur : le ciel prend de la profondeur. */
  protected look(event: PointerEvent): void {
    if (!this.motion.on()) return;
    const x = (0.5 - event.clientX / innerWidth) * 26;
    const y = (0.5 - event.clientY / innerHeight) * 18;
    this.canvas().nativeElement.style.translate = `${x}px ${y}px`;
  }
}
