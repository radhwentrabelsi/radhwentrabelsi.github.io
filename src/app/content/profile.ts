import { Text } from '../core/language';
import { Picture } from '../core/viewer';

export const LINKS = {
  email: 'radhwentrabelsi10@gmail.com',
  linkedin: 'https://www.linkedin.com/in/radhwen-trabelsi',
  github: 'https://github.com/RadhwenT',
  cv: { en: 'cv/CV_Radhwen_Trabelsi_EN.pdf', fr: 'cv/CV_Radhwen_Trabelsi_FR.pdf' },
};

export interface Step {
  when: Text;
  title: Text;
  text?: Text;
  points: Text[];
}

export const STEPS: Step[] = [
  {
    when: { en: 'From February 2027', fr: 'À partir de février 2027' },
    title: {
      en: 'Final-year intern, Sopra HR Software',
      fr: 'Stagiaire de fin d’études, Sopra HR Software',
    },
    text: {
      en: 'Design and development of a multi-agent AI system around HR Access, a human resources management solution. Team of two students, supervised by an engineer.',
      fr: 'Conception et développement d’un système multi-agents IA autour de HR Access, une solution de gestion des ressources humaines. Équipe de deux étudiants, encadrée par un ingénieur.',
    },
    points: [
      {
        en: 'Specialised agents that look up the documentation before answering (retrieval-augmented generation, RAG).',
        fr: 'Des agents spécialisés qui consultent la documentation avant de répondre (génération augmentée par la recherche, RAG).',
      },
    ],
  },
  {
    when: { en: 'August 2026', fr: 'Août 2026' },
    title: {
      en: 'Full-stack developer intern, VERMEG, Tunis',
      fr: 'Stagiaire développeur full stack, VERMEG, Tunis',
    },
    text: {
      en: 'A software vendor for banking and insurance. I was supervised by a senior full-stack engineer and project manager.',
      fr: 'Un éditeur de logiciels pour la banque et l’assurance. J’étais encadré par un ingénieur full stack senior, également chef de projet.',
    },
    points: [
      {
        en: 'Designed and built, from scratch, a web application that transforms and exchanges data between a business software package and external systems.',
        fr: 'Conception et développement, de zéro, d’une application web qui transforme et échange des données entre un progiciel métier et des systèmes externes.',
      },
      {
        en: 'Worked on the whole cycle: needs, architecture, development, containers and delivery, with regular reviews.',
        fr: 'Travail sur tout le cycle : besoin, architecture, développement, conteneurs et livraison, avec des points réguliers.',
      },
      {
        en: 'Presented the result at the end of the month. The project was approved.',
        fr: 'Présentation du résultat à la fin du mois. Le projet a été validé.',
      },
      {
        en: 'Spring Boot, Angular, PostgreSQL, Docker and Git.',
        fr: 'Spring Boot, Angular, PostgreSQL, Docker et Git.',
      },
    ],
  },
  {
    when: { en: 'Since 2024', fr: 'Depuis 2024' },
    title: {
      en: 'Bachelor’s degree in software engineering and information systems, IIT Sfax',
      fr: 'Licence en génie logiciel et systèmes d’information, IIT Sfax',
    },
    text: {
      en: 'From 12th of 184 students to 1st of 156 in one year.',
      fr: 'De la 12e place sur 184 à la 1re sur 156 en un an.',
    },
    points: [
      {
        en: 'First year, 2024-2025: 15.48/20, high honours, 12th of 184.',
        fr: 'Première année, 2024-2025 : 15,48/20, mention Bien, 12e sur 184.',
      },
      {
        en: 'Second year, 2025-2026: 17.97/20, highest honours, 1st of 156.',
        fr: 'Deuxième année, 2025-2026 : 17,97/20, mention Très Bien, 1er sur 156.',
      },
      { en: 'Third year, 2026-2027: in progress.', fr: 'Troisième année, 2026-2027 : en cours.' },
    ],
  },
  {
    when: { en: '2022 to 2023', fr: '2022 à 2023' },
    title: {
      en: 'Administrative officer, Sowaco (textile manufacturing), Sfax',
      fr: 'Agent administratif, Sowaco (confection textile), Sfax',
    },
    points: [
      {
        en: 'Contact for customers and suppliers, following orders and deadlines until they closed.',
        fr: 'Interlocuteur des clients et des fournisseurs, avec un suivi des commandes et des délais jusqu’à leur clôture.',
      },
      {
        en: 'Coordinated administrative files between management, customers and suppliers.',
        fr: 'Coordination des dossiers administratifs entre la direction, les clients et les fournisseurs.',
      },
      {
        en: 'What I kept from it: coordination, customer relations, managing risk and time.',
        fr: 'Ce que j’en garde : la coordination, la relation client, la gestion des risques et du temps.',
      },
    ],
  },
  {
    when: { en: '2019 to 2021', fr: '2019 à 2021' },
    title: {
      en: 'Administrative officer, Biogaz (gas cylinder sales), Sfax',
      fr: 'Agent administratif, Biogaz (vente de bouteilles de gaz), Sfax',
    },
    points: [
      {
        en: 'Handled customer requests, orders, deliveries and complaints.',
        fr: 'Traitement des demandes, des commandes, des livraisons et des réclamations des clients.',
      },
      {
        en: 'Followed sales and invoicing, and planned each day to meet delivery times.',
        fr: 'Suivi des ventes et de la facturation, et planification de chaque journée pour tenir les délais de livraison.',
      },
      {
        en: 'What I kept from it: a sense of responsibility.',
        fr: 'Ce que j’en garde : le sens des responsabilités.',
      },
    ],
  },
  {
    when: { en: '2017 to 2018', fr: '2017 à 2018' },
    title: {
      en: 'One year of management studies, FSEG Sfax',
      fr: 'Une année de sciences de gestion, FSEG Sfax',
    },
    text: {
      en: 'Economics, accounting and management.',
      fr: 'Économie, comptabilité et management.',
    },
    points: [],
  },
  {
    when: { en: '2017', fr: '2017' },
    title: {
      en: 'Baccalaureate in mathematics, Habib Maazoun High School, Sfax',
      fr: 'Baccalauréat en mathématiques, lycée Habib Maazoun, Sfax',
    },
    text: {
      en: 'Mathematics, physics, computer science, with Spanish as an option.',
      fr: 'Mathématiques, physique, informatique, avec l’espagnol en option.',
    },
    points: [],
  },
];

/** Niveaux du cadre européen, dans l'ordre : écouter, lire, parler, échanger, écrire. */
export const LANGUAGES: { name: Text; levels: string[]; proof?: Text }[] = [
  {
    name: { en: 'French', fr: 'Français' },
    levels: ['C2', 'C1', 'B2', 'B2', 'B2'],
    proof: { en: 'C1 at the TCF, 572/699, November 2026', fr: 'C1 au TCF, 572/699, novembre 2026' },
  },
  {
    name: { en: 'English', fr: 'Anglais' },
    levels: ['B2', 'B2', 'B2', 'B2', 'B2'],
    proof: {
      en: 'B2 at the IELTS Academic, 6.0/9, December 2026',
      fr: 'B2 à l’IELTS Academic, 6.0/9, décembre 2026',
    },
  },
  { name: { en: 'Spanish', fr: 'Espagnol' }, levels: ['A2', 'A2', 'A2', 'A2', 'A2'] },
];

/** Participations avec attestation. */
export const EVENTS: { picture: Picture; text: Text }[] = [
  {
    picture: {
      src: 'certificates/star-cinema.webp',
      width: 1600,
      height: 900,
      caption: { en: 'Star de Cinéma trophy, 2025', fr: 'Trophée Star de Cinéma, 2025' },
    },
    text: {
      en: 'Best short films competition, run by the French language unit of my institute.',
      fr: 'Compétition des meilleurs courts-métrages, organisée par l’unité de français de mon institut.',
    },
  },
  {
    picture: {
      src: 'certificates/theatre.webp',
      width: 1500,
      height: 1056,
      caption: {
        en: 'Best theatre staging competition, 2025',
        fr: 'Compétition des meilleures mises en scène de théâtre, 2025',
      },
    },
    text: {
      en: 'Second edition, on 24 April 2025. Run by the French language unit of my university group.',
      fr: 'Deuxième édition, le 24 avril 2025, organisée par l’unité de langue française de mon groupe universitaire.',
    },
  },
  {
    picture: {
      src: 'certificates/labyrinth.webp',
      width: 1500,
      height: 1056,
      caption: {
        en: 'Labyrinth of Numbers, mathematics day, 2025',
        fr: 'Labyrinthe des nombres, journée de mathématiques, 2025',
      },
    },
    text: {
      en: 'Second edition, on 17 April 2025. Run by the mathematics unit of my institute.',
      fr: 'Deuxième édition, le 17 avril 2025, organisée par l’unité de mathématiques de mon institut.',
    },
  },
];

export const ACTIVITIES: { title: Text; text: Text }[] = [
  {
    title: { en: 'Private tutoring', fr: 'Cours particuliers' },
    text: {
      en: 'I teach mathematics and computer science to secondary school pupils.',
      fr: 'J’enseigne les mathématiques et l’informatique à des élèves du secondaire.',
    },
  },
];

export const AWARDS: { picture: Picture; text: Text }[] = [
  {
    picture: {
      src: 'certificates/hackathon-trophy.webp',
      width: 1600,
      height: 900,
      caption: {
        en: 'Second prize, STUDENT-INNOV-2 hackathon, ICICE 2026',
        fr: 'Deuxième prix, hackathon STUDENT-INNOV-2, ICICE 2026',
      },
    },
    text: {
      en: 'MedTwin AI, an intelligent digital twin for health monitoring and prevention. Team of two, Hammamet, December 2026.',
      fr: 'MedTwin AI, un jumeau numérique intelligent pour le suivi et la prévention en santé. En binôme, Hammamet, décembre 2026.',
    },
  },
  {
    picture: {
      src: 'certificates/hackathon-distinction.webp',
      width: 1500,
      height: 1091,
      caption: {
        en: 'Certificate of distinction, ICICE 2026',
        fr: 'Certificat de distinction, ICICE 2026',
      },
    },
    text: {
      en: 'Awarded by the scientific jury for the excellence, innovation and scientific quality of the project.',
      fr: 'Décerné par le jury scientifique pour l’excellence, l’innovation et la qualité scientifique du projet.',
    },
  },
  {
    picture: {
      src: 'certificates/laureates.webp',
      width: 1600,
      height: 900,
      caption: {
        en: 'IIT Laureates trophy, 2025-2026',
        fr: 'Trophée Lauréats de l’IIT, 2025-2026',
      },
    },
    text: { en: 'Second year, 1st of 156 students.', fr: 'Deuxième année, 1er sur 156 étudiants.' },
  },
  {
    picture: {
      src: 'certificates/merit.webp',
      width: 1400,
      height: 988,
      caption: { en: 'Certificate of merit, 2024-2025', fr: 'Certificat de mérite, 2024-2025' },
    },
    text: { en: 'First year, 12th of 184 students.', fr: 'Première année, 12e sur 184 étudiants.' },
  },
];

/** Compétence et projets (slugs) qui la prouvent. */
export const SKILLS: { name: Text; projects: string[] }[] = [
  {
    name: { en: 'Java', fr: 'Java' },
    projects: ['medibook', 'data-transformer', 'edumanager', 'vulntrack'],
  },
  {
    name: { en: 'Spring Boot', fr: 'Spring Boot' },
    projects: ['medibook', 'data-transformer', 'vulntrack'],
  },
  {
    name: { en: 'Machine learning, Python', fr: 'Machine learning, Python' },
    projects: ['medtwin', 'zero-fuite'],
  },
  { name: { en: 'Generative AI (API)', fr: 'IA générative (API)' }, projects: ['skillup'] },
  {
    name: { en: 'Angular or React', fr: 'Angular ou React' },
    projects: ['medtwin', 'medibook', 'data-transformer', 'skillup'],
  },
  { name: { en: 'Microservices', fr: 'Microservices' }, projects: ['medibook', 'vulntrack'] },
  {
    name: { en: 'SQL databases', fr: 'Bases de données SQL' },
    projects: [
      'medtwin',
      'medibook',
      'data-transformer',
      'edumanager',
      'vulntrack',
      'techshop',
      'iit-clubs',
    ],
  },
  { name: { en: 'MongoDB', fr: 'MongoDB' }, projects: ['medibook', 'vulntrack'] },
  {
    name: { en: 'Automated tests', fr: 'Tests automatisés' },
    projects: ['medtwin', 'medibook', 'data-transformer', 'edumanager', 'techshop', 'iit-clubs'],
  },
  {
    name: { en: 'Continuous integration', fr: 'Intégration continue' },
    projects: ['medtwin', 'data-transformer', 'edumanager', 'techshop', 'iit-clubs'],
  },
  { name: { en: 'C#, ASP.NET Core', fr: 'C#, ASP.NET Core' }, projects: ['techshop'] },
  { name: { en: 'PHP', fr: 'PHP' }, projects: ['iit-clubs'] },
];

/** Toutes les compétences, par famille. */
export const TOOLKIT: { name: Text; items: Text }[] = [
  {
    name: { en: 'Programming languages', fr: 'Langages' },
    items: {
      en: 'Java, Python, C#, TypeScript, JavaScript, PHP, SQL',
      fr: 'Java, Python, C#, TypeScript, JavaScript, PHP, SQL',
    },
  },
  {
    name: { en: 'Frameworks', fr: 'Frameworks' },
    items: {
      en: 'Spring Boot, Spring Cloud, ASP.NET Core MVC, Angular, React, Flutter, JavaFX',
      fr: 'Spring Boot, Spring Cloud, ASP.NET Core MVC, Angular, React, Flutter, JavaFX',
    },
  },
  {
    name: { en: 'Databases', fr: 'Bases de données' },
    items: {
      en: 'PostgreSQL, Oracle, SQL Server, MySQL, MariaDB, MongoDB, database modelling',
      fr: 'PostgreSQL, Oracle, SQL Server, MySQL, MariaDB, MongoDB, modélisation',
    },
  },
  {
    name: { en: 'Artificial intelligence', fr: 'Intelligence artificielle' },
    items: {
      en: 'scikit-learn, pandas, NumPy, Jupyter, Hugging Face Transformers, LangChain, retrieval-augmented generation (RAG), local models with Ollama, Gemini API, prompt engineering, Streamlit',
      fr: 'scikit-learn, pandas, NumPy, Jupyter, Hugging Face Transformers, LangChain, génération augmentée par recherche (RAG), modèles locaux avec Ollama, API Gemini, prompt engineering, Streamlit',
    },
  },
  {
    name: { en: 'Data and cloud', fr: 'Data et cloud' },
    items: {
      en: 'Data warehouses, ETL, OLAP, business intelligence, Hadoop, XML and JSON, virtualisation and cloud',
      fr: 'Entrepôts de données, ETL, OLAP, business intelligence, Hadoop, XML et JSON, virtualisation et cloud',
    },
  },
  {
    name: { en: 'Architecture', fr: 'Architecture' },
    items: {
      en: 'Microservices, REST APIs, web services (SOA), UML design',
      fr: 'Microservices, API REST, services web (SOA), conception UML',
    },
  },
  {
    name: { en: 'Quality and tools', fr: 'Qualité et outils' },
    items: {
      en: 'JUnit, xUnit, Testcontainers, Postman, Swagger and OpenAPI, GitHub Actions, Docker, Git, Maven, Linux (Ubuntu, Debian)',
      fr: 'JUnit, xUnit, Testcontainers, Postman, Swagger et OpenAPI, GitHub Actions, Docker, Git, Maven, Linux (Ubuntu, Debian)',
    },
  },
  {
    name: { en: 'Working methods', fr: 'Méthodes de travail' },
    items: { en: 'Scrum, Kanban', fr: 'Scrum, Kanban' },
  },
];
