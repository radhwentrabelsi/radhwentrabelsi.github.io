const TURN = Math.PI * 2;
const TILT = (-14 * Math.PI) / 180;

/** Le système est dessiné sur 720 unités de large et 420 de haut. */
export const WIDTH = 720;
export const HEIGHT = 420;
/** Hauteur d'une orbite par rapport à sa largeur : on la voit de biais. */
export const FLAT = 0.42;

/** Demi-largeur de chaque orbite, et durée d'un tour en secondes. */
export const ORBITS = [
  { radius: 122, seconds: 24 },
  { radius: 178, seconds: 34 },
  { radius: 234, seconds: 45 },
  { radius: 290, seconds: 57 },
  { radius: 344, seconds: 72 },
];

/** Place de chaque projet : son orbite, son angle de départ et sa taille. */
const PLACES: Record<string, { orbit: number; angle: number; size: number }> = {
  medtwin: { orbit: 1, angle: 0.5, size: 1.25 },
  'zero-fuite': { orbit: 2, angle: 3.4, size: 1.1 },
  medibook: { orbit: 3, angle: 1.3, size: 1.3 },
  'data-transformer': { orbit: 4, angle: 5.1, size: 1.2 },
  edumanager: { orbit: 2, angle: 0.4, size: 1.05 },
  vulntrack: { orbit: 3, angle: 4.4, size: 0.9 },
  skillup: { orbit: 4, angle: 2.2, size: 1 },
  techshop: { orbit: 0, angle: 2.4, size: 0.85 },
  'iit-clubs': { orbit: 1, angle: 3.7, size: 0.8 },
};

export interface Position {
  /** Écart au soleil, en unités du système. */
  x: number;
  y: number;
  /** De -1, au fond, à 1, au premier plan. */
  depth: number;
  /** Direction du soleil : l'ombre est du côté opposé. */
  light: number;
  scale: number;
}

/** Position d'une planète après un certain nombre de secondes. */
export function positionOf(slug: string, seconds: number): Position {
  const place = PLACES[slug] ?? { orbit: 4, angle: 0, size: 1 };
  const orbit = ORBITS[place.orbit];
  const angle = place.angle + (seconds * TURN) / orbit.seconds;
  const along = orbit.radius * Math.cos(angle);
  const across = orbit.radius * FLAT * Math.sin(angle);
  const x = along * Math.cos(TILT) - across * Math.sin(TILT);
  const y = along * Math.sin(TILT) + across * Math.cos(TILT);
  const depth = Math.sin(angle);
  return { x, y, depth, light: Math.atan2(y, x), scale: place.size * (1 + 0.2 * depth) };
}
