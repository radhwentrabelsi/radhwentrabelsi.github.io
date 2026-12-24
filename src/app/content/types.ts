import { Text } from '../core/language';
import { Picture } from '../core/viewer';

/** Couleur d'un projet : elle le suit du bandeau d'accueil au tableau des compétences. */
export type Hue =
  'amber' | 'mint' | 'blue' | 'rose' | 'lilac' | 'sky' | 'peach' | 'olive' | 'orchid';

export type FigureName =
  'f1' | 'services' | 'rules' | 'roles' | 'deadlines' | 'levels' | 'invoice' | 'approval' | 'twin';

export interface Project {
  slug: string;
  name: string;
  hue: Hue;
  /** Le schéma affiché sur la carte et en tête de la page du projet. */
  figure: FigureName;
  pitch: Text;
  detail: Text;
  context: Text;
  team: Text;
  stack: string[];
  code: string;
  demo?: string;
  problem: Text;
  how: Text[];
  choices: { title: Text; text: Text }[];
  result: Text;
  limits: Text;
  shots: Picture[];
}
