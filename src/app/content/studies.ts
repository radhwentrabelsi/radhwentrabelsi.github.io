import { Text } from '../core/language';

/** Une matière du plan d'études : nom, semestre (1 à 6) et crédits ECTS. */
export interface Course {
  name: Text;
  semester: number;
  ects: number;
}

export interface Field {
  name: Text;
  courses: Course[];
}

const c = (semester: number, ects: number, en: string, fr: string): Course => ({
  semester,
  ects,
  name: { en, fr },
});

/** Plan d'études officiel de la licence (IIT), regroupé par domaine. */
export const FIELDS: Field[] = [
  {
    name: { en: 'Software engineering and programming', fr: 'Génie logiciel et programmation' },
    courses: [
      c(1, 4, 'Algorithms and data structures', 'Algorithmique et structures de données'),
      c(1, 3, 'Programming workshop 1', 'Atelier de programmation 1'),
      c(
        2,
        3,
        'Algorithms, data structures and complexity',
        'Algorithmique, structures de données et complexité',
      ),
      c(2, 2, 'Programming workshop 2', 'Atelier de programmation 2'),
      c(2, 2, 'Python programming', 'Programmation Python'),
      c(3, 3, 'Information systems design', 'Conception des systèmes d’information'),
      c(3, 4, 'Java programming', 'Programmation Java'),
      c(3, 3, 'Problem solving', 'Problem solving'),
      c(3, 3, 'Tutored project', 'Projet tutoré'),
      c(4, 3, 'Compilation techniques', 'Techniques de compilation'),
      c(4, 2, 'Software testing (ISTQB syllabus)', 'Tests des logiciels (programme ISTQB)'),
      c(4, 2, 'Federated project', 'Projet fédéré'),
      c(4, 3, 'Game development', 'Développement de jeux'),
      c(4, 3, '.NET programming', 'Programmation .NET'),
    ],
  },
  {
    name: { en: 'Mathematics and logic', fr: 'Mathématiques et logique' },
    courses: [
      c(1, 3, 'Algebra 1', 'Algèbre 1'),
      c(1, 3, 'Analysis 1', 'Analyse 1'),
      c(1, 3, 'Formal logic', 'Logique formelle'),
      c(2, 3, 'Algebra 2', 'Algèbre 2'),
      c(2, 3, 'Analysis 2', 'Analyse 2'),
      c(3, 4, 'Probability and statistics', 'Probabilités et statistiques'),
      c(3, 2, 'Formal languages and automata', 'Théorie des langages et automates'),
      c(3, 2, 'Graphs and optimisation', 'Graphes et optimisation'),
    ],
  },
  {
    name: {
      en: 'Systems, networks, cloud and security',
      fr: 'Systèmes, réseaux, cloud et sécurité',
    },
    courses: [
      c(1, 3, 'Operating systems 1', 'Systèmes d’exploitation 1'),
      c(
        1,
        4,
        'Logic systems and computer architecture',
        'Systèmes logiques et architecture des ordinateurs',
      ),
      c(2, 3, 'Operating systems 2', 'Systèmes d’exploitation 2'),
      c(2, 4, 'Networking fundamentals', 'Fondements des réseaux'),
      c(3, 2, 'Network services', 'Services des réseaux'),
      c(5, 3, 'Virtualisation and cloud', 'Virtualisation et cloud'),
      c(5, 2, 'IT security', 'Sécurité informatique'),
    ],
  },
  {
    name: { en: 'Data and artificial intelligence', fr: 'Data et intelligence artificielle' },
    courses: [
      c(2, 4, 'Database fundamentals', 'Fondements des bases de données'),
      c(3, 3, 'Database engineering', 'Ingénierie des bases de données'),
      c(4, 2, 'Data warehouses', 'Entrepôts de données'),
      c(4, 2, 'Database administration', 'Administration des bases de données'),
      c(4, 2, 'Indexing and multimedia', 'Techniques d’indexation et multimédia'),
      c(
        4,
        4,
        'Fundamentals of artificial intelligence',
        'Fondements de l’intelligence artificielle',
      ),
      c(5, 2, 'Big data frameworks', 'Frameworks et technologies big data'),
      c(5, 2, 'Machine learning', 'Machine learning'),
      c(5, 3, 'Business intelligence', 'Business intelligence'),
    ],
  },
  {
    name: {
      en: 'Web, mobile and distributed applications',
      fr: 'Web, mobile et applications réparties',
    },
    courses: [
      c(1, 3, 'Multimedia technologies', 'Technologies multimédias'),
      c(4, 3, 'Web technologies and programming', 'Technologies et programmation web'),
      c(5, 2, 'Mobile development', 'Développement mobile'),
      c(5, 3, 'Distributed application development', 'Développement d’applications réparties'),
      c(5, 4, 'SOA architecture and web services', 'Architecture SOA et services web'),
      c(5, 3, 'Web frameworks', 'Frameworks web'),
    ],
  },
  {
    name: { en: 'Languages, business and law', fr: 'Langues, entreprise et droit' },
    courses: [
      c(1, 2, 'English 1', 'Anglais 1'),
      c(1, 2, 'Communication techniques 1', 'Techniques de communication 1'),
      c(2, 2, 'English 2', 'Anglais 2'),
      c(2, 2, 'Communication techniques 2', 'Techniques de communication 2'),
      c(2, 2, 'Digital culture and skills', 'Culture et compétences numériques'),
      c(3, 2, 'English 3', 'Anglais 3'),
      c(3, 2, 'Business management', 'Gestion d’entreprise'),
      c(4, 2, 'English 4', 'Anglais 4'),
      c(
        4,
        2,
        'Computer law, data protection and ethics',
        'Droit informatique, protection des données et éthique',
      ),
      c(5, 2, 'English 5', 'Anglais 5'),
      c(5, 2, 'Entrepreneurship', 'Entrepreneuriat'),
      c(5, 2, 'Preparing for professional life', 'Préparation à l’environnement professionnel'),
    ],
  },
  {
    name: { en: 'Graduation project', fr: 'Projet de fin d’études' },
    courses: [
      c(
        6,
        30,
        'Internship at Sopra HR Software, from February 2027',
        'Stage chez Sopra HR Software, à partir de février 2027',
      ),
    ],
  },
];

export const credits = (courses: readonly Course[]) => courses.reduce((sum, x) => sum + x.ects, 0);
