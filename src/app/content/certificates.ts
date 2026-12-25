import { Picture } from '../core/viewer';
import { LANGS, Text, same, t } from './text';

export interface Certificate {
  name: Text;
  /** Qui l'a délivré, quand, et ce qu'il prouve. */
  detail: Text;
  /** Affiché en grand sur la vignette : un niveau ou un rang. */
  badge?: Text;
  /** Le chemin des images ne change jamais : il est écrit dans les CV. */
  image: Pick<Picture, 'src' | 'width' | 'height'>;
}

export interface Group {
  name: Text;
  items: Certificate[];
}

const image = (name: string, width: number, height: number) => ({
  src: `certificates/${name}.webp`,
  width,
  height,
});

const OCTOBER = t(
  'October 2026',
  'octobre 2026',
  'ottobre 2026',
  'Oktober 2026',
  'octubre de 2026',
);
const EXAM = t(
  'Exam passed',
  'Examen réussi',
  'Esame superato',
  'Prüfung bestanden',
  'Examen aprobado',
);
const COURSE = t(
  'Course completed',
  'Cours terminé',
  'Corso completato',
  'Kurs abgeschlossen',
  'Curso completado',
);
const NUMBER = t('certificate', 'certificat', 'certificato', 'Zertifikat', 'certificado');
const FIRST = t('1st', '1er', '1°', '1.', '1.º');
const SECOND = t('2nd', '2e', '2°', '2.', '2.º');

/** Examen réussi ou simple cours terminé : le site ne confond pas les deux. */
const proof = (issuer: string, kind: Text, id?: string): Text =>
  Object.fromEntries(
    LANGS.map((l) => [
      l,
      `${issuer}, ${OCTOBER[l]}. ${kind[l]}${id ? `, ${NUMBER[l]} ${id}` : ''}`,
    ]),
  ) as Text;

/** Trois rangées de cinq, de la plus demandée à la plus personnelle. */
export const CERTIFICATES: Group[] = [
  {
    name: t(
      'Languages and results',
      'Langues et résultats',
      'Lingue e risultati',
      'Sprachen und Ergebnisse',
      'Idiomas y resultados',
    ),
    items: [
      {
        // Copie dont la date de naissance, les numéros, la photo et le QR code sont masqués.
        name: t(
          'TCF, French level C1',
          'TCF, français niveau C1',
          'TCF, francese livello C1',
          'TCF, Französisch Niveau C1',
          'TCF, francés nivel C1',
        ),
        detail: t(
          'France Éducation international, November 2026. Score: 572/699',
          'France Éducation international, novembre 2026. Score : 572/699',
          'France Éducation international, novembre 2026. Punteggio: 572/699',
          'France Éducation international, November 2026. Ergebnis: 572/699',
          'France Éducation international, noviembre de 2026. Puntuación: 572/699',
        ),
        badge: same('C1'),
        image: image('tcf', 1364, 1191),
      },
      {
        // Copie dont la date de naissance, les numéros et la photo sont masqués.
        name: t(
          'IELTS Academic, English level B2',
          'IELTS Academic, anglais niveau B2',
          'IELTS Academic, inglese livello B2',
          'IELTS Academic, Englisch Niveau B2',
          'IELTS Academic, inglés nivel B2',
        ),
        detail: t(
          'British Council, IDP, Cambridge English, December 2026. Score: 6.0/9',
          'British Council, IDP, Cambridge English, décembre 2026. Score : 6.0/9',
          'British Council, IDP, Cambridge English, dicembre 2026. Punteggio: 6.0/9',
          'British Council, IDP, Cambridge English, Dezember 2026. Ergebnis: 6.0/9',
          'British Council, IDP, Cambridge English, diciembre de 2026. Puntuación: 6.0/9',
        ),
        badge: same('B2'),
        image: image('ielts', 1240, 1118),
      },
      {
        // Copie dont la date de naissance et le numéro de carte d'identité sont masqués.
        name: t(
          'Certificate of grades and ranking',
          'Attestation de moyennes et de classement',
          'Attestato di medie e classifica',
          'Bescheinigung über Noten und Rang',
          'Certificado de notas y clasificación',
        ),
        detail: t(
          'IIT Sfax, October 2026. 17.97/20 in the second year, 1st of 156',
          'IIT Sfax, octobre 2026. 17,97/20 en deuxième année, 1er sur 156',
          'IIT Sfax, ottobre 2026. 17,97/20 al secondo anno, 1° su 156',
          'IIT Sfax, Oktober 2026. 17,97/20 im zweiten Studienjahr, Platz 1 von 156',
          'IIT Sfax, octubre de 2026. 17,97/20 en segundo curso, 1.º de 156',
        ),
        badge: FIRST,
        image: image('ranking', 1368, 1590),
      },
      {
        name: t(
          'IIT Laureates trophy, 2025-2026',
          'Trophée Lauréats de l’IIT, 2025-2026',
          'Trofeo «Lauréats de l’IIT», 2025-2026',
          'Trophäe „Lauréats de l’IIT“, 2025-2026',
          'Trofeo «Lauréats de l’IIT», 2025-2026',
        ),
        detail: t(
          'Second year, 1st of 156 students',
          'Deuxième année, 1er sur 156 étudiants',
          'Secondo anno, 1° su 156 studenti',
          'Zweites Studienjahr, Platz 1 von 156',
          'Segundo curso, 1.º de 156 estudiantes',
        ),
        image: image('laureates', 1600, 900),
      },
      {
        name: t(
          'Certificate of merit, 2024-2025',
          'Certificat de mérite, 2024-2025',
          'Certificato di merito, 2024-2025',
          'Verdienstzertifikat, 2024-2025',
          'Certificado de mérito, 2024-2025',
        ),
        detail: t(
          'First year, 12th of 184 students',
          'Première année, 12e sur 184 étudiants',
          'Primo anno, 12° su 184 studenti',
          'Erstes Studienjahr, Platz 12 von 184',
          'Primer curso, 12.º de 184 estudiantes',
        ),
        image: image('merit', 1400, 988),
      },
    ],
  },
  {
    name: t(
      'Certifications',
      'Certifications',
      'Certificazioni',
      'Zertifizierungen',
      'Certificaciones',
    ),
    items: [
      {
        name: same('Scrum Fundamentals Certified (SFC)'),
        detail: proof('SCRUMstudy', EXAM, '1203384'),
        image: image('scrum-fundamentals', 1210, 935),
      },
      {
        name: same('Scrum for Operations & DevOps Fundamentals Certified (SODFC)'),
        detail: proof('SCRUMstudy', EXAM, '1203386'),
        image: image('scrum-devops', 1210, 935),
      },
      {
        name: same('Kanban Essentials Certified (KEC)'),
        detail: proof('Kanbanstudy', EXAM, '1203389'),
        image: image('kanban-essentials', 1210, 935),
      },
      {
        name: same('Cybersecurity and Cloud Fundamentals (NSE 1)'),
        detail: proof('Fortinet Training Institute', COURSE),
        image: image('fortinet-cybersecurity', 1287, 936),
      },
      {
        name: same('Introduction to Next Generation Firewall (NSE 2)'),
        detail: proof('Fortinet Training Institute', COURSE),
        image: image('fortinet-firewall', 1287, 936),
      },
    ],
  },
  {
    name: t('Competitions', 'Concours', 'Concorsi', 'Wettbewerbe', 'Concursos'),
    items: [
      {
        name: t(
          'Second prize, STUDENT-INNOV-2 hackathon',
          'Deuxième prix, hackathon STUDENT-INNOV-2',
          'Secondo premio, hackathon STUDENT-INNOV-2',
          'Zweiter Preis, Hackathon STUDENT-INNOV-2',
          'Segundo premio, hackathon STUDENT-INNOV-2',
        ),
        detail: t(
          'MedTwin AI, team of two. ICICE 2026, Hammamet, December 2026',
          'MedTwin AI, en binôme. ICICE 2026, Hammamet, décembre 2026',
          'MedTwin AI, in coppia. ICICE 2026, Hammamet, dicembre 2026',
          'MedTwin AI, im Zweierteam. ICICE 2026, Hammamet, Dezember 2026',
          'MedTwin AI, en pareja. ICICE 2026, Hammamet, diciembre de 2026',
        ),
        badge: SECOND,
        image: image('hackathon-trophy', 1600, 900),
      },
      {
        name: t(
          'Certificate of distinction, ICICE 2026',
          'Certificat de distinction, ICICE 2026',
          'Certificato di distinzione, ICICE 2026',
          'Auszeichnungsurkunde, ICICE 2026',
          'Certificado de distinción, ICICE 2026',
        ),
        detail: t(
          'From the scientific jury, for the excellence, innovation and quality of MedTwin AI',
          'Du jury scientifique, pour l’excellence, l’innovation et la qualité de MedTwin AI',
          'Dalla giuria scientifica, per l’eccellenza, l’innovazione e la qualità di MedTwin AI',
          'Von der wissenschaftlichen Jury, für Exzellenz, Innovation und Qualität von MedTwin AI',
          'Del jurado científico, por la excelencia, la innovación y la calidad de MedTwin AI',
        ),
        image: image('hackathon-distinction', 1500, 1091),
      },
      {
        name: t(
          'Star de Cinéma trophy, 2025',
          'Trophée Star de Cinéma, 2025',
          'Trofeo «Star de Cinéma», 2025',
          'Trophäe „Star de Cinéma“, 2025',
          'Trofeo «Star de Cinéma», 2025',
        ),
        detail: t(
          'Best short films competition, French language unit of my institute',
          'Compétition des meilleurs courts-métrages, unité de français de mon institut',
          'Concorso dei migliori cortometraggi, unità di francese del mio istituto',
          'Wettbewerb der besten Kurzfilme, Französisch-Abteilung meines Instituts',
          'Concurso de los mejores cortometrajes, unidad de francés de mi instituto',
        ),
        image: image('star-cinema', 1600, 900),
      },
      {
        name: t(
          'Best theatre staging competition',
          'Compétition des meilleures mises en scène de théâtre',
          'Concorso delle migliori messe in scena teatrali',
          'Wettbewerb der besten Theaterinszenierungen',
          'Concurso de las mejores puestas en escena teatrales',
        ),
        detail: t(
          'Participation, second edition, 24 April 2025',
          'Participation, deuxième édition, 24 avril 2025',
          'Partecipazione, seconda edizione, 24 aprile 2025',
          'Teilnahme, zweite Ausgabe, 24. April 2025',
          'Participación, segunda edición, 24 de abril de 2025',
        ),
        image: image('theatre', 1500, 1056),
      },
      {
        name: t(
          'Labyrinth of Numbers, mathematics day',
          'Labyrinthe des nombres, journée de mathématiques',
          'Labirinto dei numeri, giornata della matematica',
          'Labyrinth der Zahlen, Tag der Mathematik',
          'Laberinto de los números, día de las matemáticas',
        ),
        detail: t(
          'Participation, second edition, 17 April 2025',
          'Participation, deuxième édition, 17 avril 2025',
          'Partecipazione, seconda edizione, 17 aprile 2025',
          'Teilnahme, zweite Ausgabe, 17. April 2025',
          'Participación, segunda edición, 17 de abril de 2025',
        ),
        image: image('labyrinth', 1500, 1056),
      },
    ],
  },
];
