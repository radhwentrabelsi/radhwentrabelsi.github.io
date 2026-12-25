import { Component } from '@angular/core';

/** Petite planète plate : un disque, une bande, une ombre. Sa couleur vient de data-hue. */
@Component({
  selector: 'app-planet',
  template: `
    <svg viewBox="-20 -20 40 40" aria-hidden="true">
      <circle r="19" />
      <path class="band" d="M-18-6Q0 2 18-6L19 0Q0 8-19 0Z" />
      <path d="M0-19A19 19 0 0 1 0 19A24 24 0 0 0 0-19Z" />
    </svg>
  `,
  styles: `
    :host {
      display: block;
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    circle {
      fill: var(--hue);
    }
    path {
      fill: var(--shade);
    }
    .band {
      fill-opacity: 0.55;
    }
  `,
})
export class Planet {}
