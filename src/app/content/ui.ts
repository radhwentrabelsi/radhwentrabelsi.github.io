import { Lang } from './text';
import { de } from './ui/de';
import { Ui, en } from './ui/en';
import { es } from './ui/es';
import { fr } from './ui/fr';
import { it } from './ui/it';

export type { Ui };

/** Textes de l'interface : un fichier par langue. */
export const UI: Record<Lang, Ui> = { en, fr, it, de, es };
