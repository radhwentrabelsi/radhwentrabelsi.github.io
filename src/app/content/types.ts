import { Picture } from '../core/viewer';
import { Text } from './text';

/** Couleur d'un projet : elle le suit de sa planète jusqu'au tableau des compétences. */
export type Hue =
  'amber' | 'mint' | 'blue' | 'rose' | 'lilac' | 'sky' | 'peach' | 'olive' | 'orchid';

/** Ce que l'accueil montre d'un projet. */
export interface Project {
  slug: string;
  name: string;
  hue: Hue;
  code: string;
  demo?: string;
  /** Une ligne, sous le système de planètes. */
  short: Text;
  pitch: Text;
  detail: Text;
}

/** L'étude de cas, chargée seulement avec la page du projet. */
export interface CaseStudy {
  context: Text;
  team: Text;
  stack: string[];
  /** Trois chiffres à retenir, tirés du projet. */
  numbers: { value: Text; label: Text }[];
  problem: Text;
  how: Text[];
  choices: { title: Text; text: Text }[];
  result: Text;
  limits: Text;
  shots: Picture[];
}
