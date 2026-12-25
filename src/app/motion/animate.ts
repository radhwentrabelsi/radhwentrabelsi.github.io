import { DestroyRef, ElementRef, afterNextRender, effect, inject } from '@angular/core';
import { Motion } from '../core/motion';

/**
 * À appeler dans le constructeur d'un composant. Appelle draw à chaque image, avec les secondes
 * écoulées, mais seulement si le composant est à l'écran et si les animations sont en marche.
 */
export function animate(draw: (seconds: number) => void): void {
  const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  const motion = inject(Motion);
  const destroyed = inject(DestroyRef);
  let visible = false;
  let frame = 0;
  let last = 0;

  const request = () => {
    if (!frame && visible && motion.on()) frame = requestAnimationFrame(loop);
  };
  const loop = (now: number) => {
    // Après une pause, on repart sans rattraper le temps perdu.
    const seconds = Math.min(0.05, (now - last) / 1000);
    last = now;
    frame = 0;
    draw(seconds);
    request();
  };

  afterNextRender(() => {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      request();
    });
    observer.observe(host);
    destroyed.onDestroy(() => {
      visible = false;
      observer.disconnect();
      cancelAnimationFrame(frame);
    });
  });
  effect(() => {
    if (motion.on()) request();
  });
}
