import { Component, ElementRef, computed, inject, signal, viewChildren } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../../content/projects';
import { Language } from '../../core/language';
import { Motion } from '../../core/motion';
import { Theme } from '../../core/theme';
import { animate } from '../../motion/animate';
import { Planet } from '../../motion/planet';
import { FLAT, HEIGHT, ORBITS, Position, WIDTH, positionOf } from './orbits';

/** Au-delà, l'étiquette d'une planète s'aligne sur elle pour rester à l'écran. */
const EDGE = 160;

/** Les unités cqw suivent la largeur du système : aucune mesure à refaire quand la fenêtre change. */
const styleOf = ({ x, y, depth, light, scale }: Position) => ({
  translate: `${((x / WIDTH) * 100).toFixed(3)}cqw ${((y / WIDTH) * 100).toFixed(3)}cqw`,
  'z-index': depth > 0 ? '3' : '1',
  '--light': `${light.toFixed(3)}rad`,
  '--scale': scale.toFixed(3),
});

/** Les neuf projets tournent autour du soleil. Le soleil allume et éteint le jour. */
@Component({
  selector: 'app-orbit',
  imports: [RouterLink, Planet],
  styleUrl: './orbit.css',
  template: `
    <div class="system">
      <svg [attr.viewBox]="viewBox" aria-hidden="true">
        <g transform="rotate(-14)">
          @for (orbit of orbits; track orbit.radius) {
            <ellipse [attr.rx]="orbit.radius" [attr.ry]="orbit.radius * flat" />
          }
        </g>
      </svg>
      <button
        type="button"
        class="sun"
        [attr.aria-label]="theme.dark() ? ui().lightMode : ui().darkMode"
        [title]="theme.dark() ? ui().lightMode : ui().darkMode"
        (click)="theme.toggle()"
      ></button>
      @for (world of worlds; track world.project.slug; let i = $index) {
        <a
          #planet
          class="planet"
          [class.on]="i === shown()"
          [class.left]="world.start.x < -edge"
          [class.right]="world.start.x > edge"
          [attr.data-hue]="world.project.hue"
          [style]="world.style"
          [routerLink]="language.projectUrl(world.project.slug)"
          (pointerenter)="held.set(i)"
          (pointerleave)="held.set(null)"
          (focus)="held.set(i)"
          (blur)="held.set(null)"
        >
          <app-planet />
          <span class="label">{{ world.project.name }}</span>
        </a>
      }
    </div>
    <p>{{ held() === null && !motion.on() ? ui().hero.orbit : note() }}</p>
  `,
})
export class Orbit {
  protected readonly language = inject(Language);
  protected readonly motion = inject(Motion);
  protected readonly theme = inject(Theme);
  protected readonly ui = this.language.ui;

  protected readonly viewBox = `${-WIDTH / 2} ${-HEIGHT / 2} ${WIDTH} ${HEIGHT}`;
  protected readonly orbits = ORBITS;
  protected readonly flat = FLAT;
  protected readonly edge = EDGE;
  /** La première position est écrite dans la page : rien ne saute au chargement. */
  protected readonly worlds = PROJECTS.map((project) => {
    const start = positionOf(project.slug, 0);
    return { project, start, style: styleOf(start) };
  });

  /** Planète survolée ou atteinte au clavier ; sinon, une visite guidée les montre une par une. */
  protected readonly held = signal<number | null>(null);
  protected readonly shown = computed(
    () => this.held() ?? Math.floor(this.motion.step() / 3) % PROJECTS.length,
  );
  protected readonly note = computed(() => PROJECTS[this.shown()].short[this.language.current()]);

  private readonly planets = viewChildren<ElementRef<HTMLElement>>('planet');

  constructor() {
    let time = 0;
    let speed = 1;
    animate((seconds) => {
      // Les orbites ralentissent puis s'arrêtent sous le pointeur : une planète se vise facilement.
      speed += ((this.held() === null ? 1 : 0) - speed) * Math.min(1, seconds * 6);
      time += seconds * speed;
      this.planets().forEach(({ nativeElement: planet }, i) => {
        const position = positionOf(PROJECTS[i].slug, time);
        for (const [name, value] of Object.entries(styleOf(position)))
          planet.style.setProperty(name, value);
        planet.classList.toggle('left', position.x < -EDGE);
        planet.classList.toggle('right', position.x > EDGE);
      });
    });
  }
}
