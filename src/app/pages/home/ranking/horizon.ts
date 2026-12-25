import { Bar } from './sorts';

const TURN = Math.PI * 2;
/** Le sol dépasse sous la zone du tri, pour se fondre dans la page. */
const BELOW = 220;

type Rgb = readonly [number, number, number];

const rgb = (hex: string): Rgb =>
  [1, 3, 5].map((i) => parseInt(hex.trim().slice(i, i + 2), 16)) as unknown as Rgb;

const mix = (a: Rgb, b: Rgb, part: number): Rgb =>
  [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * part)) as unknown as Rgb;

/** Dessine les barres debout sur l'horizon d'une planète. Les couleurs viennent de styles.css. */
export class Horizon {
  private readonly pen: CanvasRenderingContext2D;
  /** Le sol ne change pas : il est peint une fois, puis recopié. */
  private readonly ground = document.createElement('canvas');
  private width = 0;
  private height = 0;
  private radius = 0;
  private top = 0;
  private step = 0;
  /** Marge avant la première barre : inclinée, elle ne doit pas sortir de l'écran. */
  private margin = 0;
  private colors!: { low: Rgb; high: Rgb; hit: Rgb; me: string; base: string; dawn: string };
  private rock = '';

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.pen = canvas.getContext('2d')!;
  }

  /** À refaire quand la taille ou le mode change. */
  fit(width: number, zone: number, count: number): void {
    const sharp = Math.min(2, devicePixelRatio || 1);
    this.width = width;
    this.height = zone + BELOW;
    for (const canvas of [this.canvas, this.ground]) {
      canvas.width = width * sharp;
      canvas.height = this.height * sharp;
    }
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.radius = Math.max(760, width * 2.2);
    const drop = this.radius - Math.sqrt(this.radius ** 2 - (width / 2) ** 2);
    this.top = zone - drop - 12;
    this.margin = Math.max(16, (this.top - 44) * 0.27);
    this.step = (width - 2 * this.margin) / count;
    this.paintGround(sharp);
  }

  /** Abscisse de la barre placée au rang donné. */
  at(rank: number): number {
    return this.margin + rank * this.step;
  }

  /** Dessine une image et renvoie le sommet de ma barre. */
  draw(bars: readonly Bar[], dawn: number, spin: number): { x: number; y: number } {
    const { pen, width, height, radius, colors } = this;
    const sharp = this.canvas.width / width;
    const [cx, cy] = [width / 2, this.top + radius];
    const thick = Math.max(1.2, this.step * 0.74);
    const room = this.top - 44;

    const stand = (bar: Bar, color: string, extra: number) => {
      const angle = (bar.x + this.step / 2 - cx) / radius;
      const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
      const size = Math.min(room, ((bar.value - 2.6) / 15.37) * room * 0.93 + bar.lift * room);
      pen.setTransform(sharp * cos, sharp * sin, -sharp * sin, sharp * cos, sharp * cx, sharp * cy);
      pen.fillStyle = color;
      pen.fillRect(-thick / 2 - extra, -radius - size, thick + 2 * extra, size);
      return { x: cx + (radius + size) * sin, y: cy - (radius + size) * cos };
    };

    pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    pen.clearRect(0, 0, width, height);
    let mine: Bar | undefined;
    for (const bar of bars) {
      if (bar.me) mine = bar;
      else {
        const color = mix(mix(colors.low, colors.high, bar.tone), colors.hit, bar.heat);
        stand(bar, `rgb(${color.join(' ')})`, 0);
      }
    }
    // Comme une aurore : les barres s'effacent en touchant le sol.
    pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    pen.globalCompositeOperation = 'source-atop';
    const fade = pen.createRadialGradient(cx, cy, radius, cx, cy, radius + room * 0.62);
    fade.addColorStop(0, `rgb(${colors.base} / 0.8)`);
    fade.addColorStop(1, `rgb(${colors.base} / 0)`);
    pen.fillStyle = fade;
    pen.fillRect(0, 0, width, height);
    pen.globalCompositeOperation = 'source-over';
    const tip = mine ? stand(mine, colors.me, 1.5) : { x: 0, y: 0 };

    pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    pen.globalCompositeOperation = 'destination-over';
    if (dawn > 0.01) this.sunrise(dawn, cx, cy);
    pen.globalCompositeOperation = 'source-over';
    pen.drawImage(this.ground, 0, 0, width, height);
    this.craters(spin, cx, cy);
    return tip;
  }

  /** La lumière se lève derrière ma barre quand le tri se termine. */
  private sunrise(power: number, cx: number, cy: number): void {
    const { pen, width, height, radius, colors } = this;
    const x = this.margin;
    const y = cy - Math.sqrt(radius ** 2 - (x - cx) ** 2);
    const far = width * 0.55;
    pen.save();
    pen.beginPath();
    pen.rect(0, 0, width, height);
    pen.arc(cx, cy, radius, 0, TURN, true);
    pen.clip('evenodd');
    pen.translate(x, y);
    pen.scale(1, Math.min(0.9, (y - 6) / far));
    const light = pen.createRadialGradient(0, 0, 0, 0, 0, far);
    light.addColorStop(0, `rgb(${colors.dawn} / ${0.75 * power})`);
    light.addColorStop(0.3, `rgb(${colors.dawn} / ${0.24 * power})`);
    light.addColorStop(1, `rgb(${colors.dawn} / 0)`);
    pen.fillStyle = light;
    pen.beginPath();
    pen.arc(0, 0, far, 0, TURN);
    pen.fill();
    pen.restore();
  }

  /** Des cratères défilent : la planète tourne. */
  private craters(spin: number, cx: number, cy: number): void {
    const { pen, radius, width } = this;
    const span = (width / radius) * 1.5;
    pen.fillStyle = this.rock;
    for (let i = 0; i < 16; i++) {
      const angle = (((i / 16 + spin * 0.012) % 1) - 0.5) * span;
      const depth = radius - 22 - ((i * 29) % 74);
      const size = 14 + ((i * 17) % 34);
      pen.beginPath();
      pen.ellipse(
        cx + depth * Math.sin(angle),
        cy - depth * Math.cos(angle),
        size,
        size * 0.26,
        angle,
        0,
        TURN,
      );
      pen.fill();
    }
  }

  private paintGround(sharp: number): void {
    const style = getComputedStyle(this.canvas);
    const read = (name: string) => style.getPropertyValue(`--${name}`).trim();
    this.colors = {
      low: rgb(read('bar-low')),
      high: rgb(read('bar-high')),
      hit: rgb(read('bar-hit')),
      me: read('bar-me'),
      base: rgb(read('bar-base')).join(' '),
      dawn: read('dawn'),
    };
    this.rock = read('rock');

    const { radius } = this;
    const [cx, cy] = [this.width / 2, this.top + radius];
    const pen = this.ground.getContext('2d')!;
    pen.scale(sharp, sharp);
    const disc = (size: number, fill: string | CanvasGradient) => {
      pen.fillStyle = fill;
      pen.beginPath();
      pen.arc(cx, cy, size, 0, TURN);
      pen.fill();
    };
    const air = pen.createRadialGradient(cx, cy, radius, cx, cy, radius + 34);
    air.addColorStop(0, `rgb(${read('air')} / 0.34)`);
    air.addColorStop(1, `rgb(${read('air')} / 0)`);
    disc(radius + 34, air);
    pen.globalCompositeOperation = 'destination-out';
    disc(radius, '#000');
    pen.globalCompositeOperation = 'source-over';
    const deep = read('land-deep');
    const land = pen.createRadialGradient(cx, cy, radius - BELOW, cx, cy, radius);
    land.addColorStop(0, `rgb(${deep} / 0)`);
    land.addColorStop(0.55, `rgb(${deep} / 1)`);
    land.addColorStop(1, read('land'));
    disc(radius, land);
    pen.strokeStyle = read('rim');
    pen.lineWidth = 2;
    pen.beginPath();
    pen.arc(cx, cy, radius, 0, TURN);
    pen.stroke();
  }
}
