import { Text } from '../core/language';

/** Couleur d'un projet : elle le suit du bandeau d'accueil au tableau des compétences. */
export type Hue = 'amber' | 'mint' | 'blue' | 'rose' | 'lilac' | 'neutral';

export type FigureName = 'f1' | 'services' | 'rules' | 'roles' | 'deadlines';

export interface Shot {
  src: string;
  width: number;
  height: number;
  caption: Text;
}

export interface Project {
  slug: string;
  name: string;
  hue: Hue;
  /** Les projets mis en avant ont un bandeau coloré et un schéma sur l'accueil. */
  figure?: FigureName;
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
  shots: Shot[];
}
