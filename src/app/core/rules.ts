import { Lang } from './language';

/** Les quatre règles du Data Transformer, appliquées ici au titre de la page d'accueil. */
export type Rule = 'rename' | 'concat' | 'upper' | 'date';
export const RULES: readonly Rule[] = ['rename', 'concat', 'upper', 'date'];

export interface RawRecord {
  nom: string;
  prenom: string;
  debut: string;
}

export interface Headline {
  /** Les deux lignes du nom ; field est le champ brut, affiché tant que la règle « concat » est coupée. */
  lines: { value: string; field: string }[];
  label: string;
  date: string;
}

export const RECORD: RawRecord = { nom: 'Trabelsi', prenom: 'Radhwen', debut: '2024-09-01' };

const LABEL: Record<Lang, string> = {
  en: 'Software engineering student since',
  fr: 'Étudiant en génie logiciel depuis',
};

export function transform(record: RawRecord, active: ReadonlySet<Rule>, lang: Lang): Headline {
  const last = active.has('upper') ? record.nom.toUpperCase() : record.nom;
  return {
    lines: active.has('concat')
      ? [
          { value: record.prenom, field: '' },
          { value: last, field: '' },
        ]
      : [
          { value: last, field: 'nom' },
          { value: record.prenom, field: 'prenom' },
        ],
    label: active.has('rename') ? LABEL[lang] : 'debut',
    date: active.has('date') ? formatMonth(record.debut, lang) : record.debut,
  };
}

function formatMonth(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(iso),
  );
}
