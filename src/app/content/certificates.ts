import { Text } from '../core/language';

export interface Certificate {
  name: Text;
  issuer: string;
  date: Text;
  /** Examen réussi, ou simple cours terminé : le site ne confond pas les deux. */
  kind: 'exam' | 'course';
  id?: string;
  image: { src: string; width: number; height: number };
  /** Affiche le niveau en grand à la place d'une vignette. */
  level?: { name: string; score: string };
}

const same = (text: string): Text => ({ en: text, fr: text });
const october: Text = { en: 'October 2026', fr: 'octobre 2026' };
const image = (name: string, width: number, height: number) => ({
  src: `certificates/${name}.webp`,
  width,
  height,
});

export const CERTIFICATES: Certificate[] = [
  {
    // Copie dont la date de naissance, les numéros, la photo et le QR code sont masqués.
    name: { en: 'TCF, French level C1', fr: 'TCF, français niveau C1' },
    issuer: 'France Éducation international',
    date: { en: 'November 2026', fr: 'novembre 2026' },
    kind: 'exam',
    level: { name: 'C1', score: '572/699' },
    image: image('tcf', 1364, 1191),
  },
  {
    // Copie dont la date de naissance, les numéros et la photo sont masqués.
    name: { en: 'IELTS Academic, English level B2', fr: 'IELTS Academic, anglais niveau B2' },
    issuer: 'British Council, IDP, Cambridge English',
    date: { en: 'December 2026', fr: 'décembre 2026' },
    kind: 'exam',
    level: { name: 'B2', score: '6.0/9' },
    image: image('ielts', 1240, 1118),
  },
  {
    name: same('Scrum Fundamentals Certified (SFC)'),
    issuer: 'SCRUMstudy',
    date: october,
    kind: 'exam',
    id: '1203384',
    image: image('scrum-fundamentals', 1210, 935),
  },
  {
    name: same('Scrum for Operations & DevOps Fundamentals Certified (SODFC)'),
    issuer: 'SCRUMstudy',
    date: october,
    kind: 'exam',
    id: '1203386',
    image: image('scrum-devops', 1210, 935),
  },
  {
    name: same('Kanban Essentials Certified (KEC)'),
    issuer: 'Kanbanstudy',
    date: october,
    kind: 'exam',
    id: '1203389',
    image: image('kanban-essentials', 1210, 935),
  },
  {
    name: same('Cybersecurity and Cloud Fundamentals (NSE 1)'),
    issuer: 'Fortinet Training Institute',
    date: october,
    kind: 'course',
    image: image('fortinet-cybersecurity', 1287, 936),
  },
  {
    name: same('Introduction to Next Generation Firewall (NSE 2)'),
    issuer: 'Fortinet Training Institute',
    date: october,
    kind: 'course',
    image: image('fortinet-firewall', 1287, 936),
  },
];
