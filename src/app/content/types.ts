import { Text } from '../core/language';
import { Picture } from '../core/viewer';

/** Couleur d'un projet : elle le suit du bandeau d'accueil au tableau des compétences. */
export type Hue = 'amber' | 'mint' | 'blue' | 'rose' | 'lilac' | 'neutral';

export type FigureName = 'f1' | 'services' | 'rules' | 'roles' | 'deadlines';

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
  shots: Picture[];
}
