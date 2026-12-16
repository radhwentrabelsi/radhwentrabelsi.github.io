import { Text } from '../core/language';

export const LINKS = {
  email: 'radhwentrabelsi10@gmail.com',
  linkedin: 'https://www.linkedin.com/in/radhwen-trabelsi',
  github: 'https://github.com/RadhwenT',
  cv: { en: 'cv/CV_Radhwen_Trabelsi_EN.pdf', fr: 'cv/CV_Radhwen_Trabelsi_FR.pdf' },
};

export const STEPS: { when: Text; title: Text; text: Text }[] = [
  {
    when: { en: 'August 2026', fr: 'Août 2026' },
    title: {
      en: 'Full-stack developer intern, VERMEG, Tunis',
      fr: 'Stagiaire développeur full stack, VERMEG, Tunis',
    },
    text: {
      en: 'A web application built from scratch, from analysis to delivery, and approved by my supervisor.',
      fr: 'Une application web développée de zéro, de l’analyse à la livraison, et validée par mon encadrant.',
    },
  },
  {
    when: { en: 'Since 2024', fr: 'Depuis 2024' },
    title: {
      en: 'Bachelor’s degree in software engineering and information systems, IIT Sfax',
      fr: 'Licence en génie logiciel et systèmes d’information, IIT Sfax',
    },
    text: {
      en: 'First year: 15.48/20, 12th of 184. Second year: 17.97/20, 1st of 156.',
      fr: 'Première année : 15,48/20, 12e sur 184. Deuxième année : 17,97/20, 1er sur 156.',
    },
  },
  {
    when: { en: '2022 to 2023', fr: '2022 à 2023' },
    title: {
      en: 'Administrative officer, Sowaco (textile)',
      fr: 'Agent administratif, Sowaco (textile)',
    },
    text: {
      en: 'Contact for customers and suppliers, following each order until it closed.',
      fr: 'Interlocuteur des clients et des fournisseurs, avec un suivi des commandes jusqu’à leur clôture.',
    },
  },
  {
    when: { en: '2019 to 2021', fr: '2019 à 2021' },
    title: {
      en: 'Administrative officer, Biogaz (gas cylinders)',
      fr: 'Agent administratif, Biogaz (bouteilles de gaz)',
    },
    text: {
      en: 'Orders, deliveries, complaints and invoicing.',
      fr: 'Commandes, livraisons, réclamations et facturation.',
    },
  },
  {
    when: { en: '2017 to 2018', fr: '2017 à 2018' },
    title: {
      en: 'One year of management studies, FSEG Sfax',
      fr: 'Une année de gestion, FSEG Sfax',
    },
    text: {
      en: 'After a baccalaureate in mathematics.',
      fr: 'Après un baccalauréat en mathématiques.',
    },
  },
];

export const LANGUAGES: Text[] = [
  { en: 'French, C1 (TCF, 572/699)', fr: 'Français, C1 (TCF, 572/699)' },
  { en: 'English, B2', fr: 'Anglais, B2' },
  { en: 'Arabic, native', fr: 'Arabe, langue maternelle' },
  { en: 'Spanish, A2', fr: 'Espagnol, A2' },
];

export const CERTIFICATIONS = [
  'Fortinet NSE 1, NSE 2',
  'Scrum Fundamentals (SFC)',
  'Scrum for Operations and DevOps (SODFC)',
  'Kanban Essentials (KEC)',
];

export const AWARDS: Text[] = [
  { en: 'IIT Laureates trophy, 2025-2026', fr: 'Trophée Lauréats de l’IIT, 2025-2026' },
  { en: 'Certificate of merit, 2024-2025', fr: 'Certificat de mérite, 2024-2025' },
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
    projects: ['zero-fuite'],
  },
  { name: { en: 'Generative AI (API)', fr: 'IA générative (API)' }, projects: ['skillup'] },
  {
    name: { en: 'Angular or React', fr: 'Angular ou React' },
    projects: ['medibook', 'data-transformer', 'skillup'],
  },
  { name: { en: 'Microservices', fr: 'Microservices' }, projects: ['medibook', 'vulntrack'] },
  {
    name: { en: 'SQL databases', fr: 'Bases de données SQL' },
    projects: ['medibook', 'data-transformer', 'edumanager', 'vulntrack', 'techshop', 'iit-clubs'],
  },
  { name: { en: 'MongoDB', fr: 'MongoDB' }, projects: ['medibook', 'vulntrack'] },
  {
    name: { en: 'Automated tests', fr: 'Tests automatisés' },
    projects: ['medibook', 'data-transformer', 'edumanager', 'techshop', 'iit-clubs'],
  },
  {
    name: { en: 'Continuous integration', fr: 'Intégration continue' },
    projects: ['data-transformer', 'edumanager', 'techshop', 'iit-clubs'],
  },
  { name: { en: 'C#, ASP.NET Core', fr: 'C#, ASP.NET Core' }, projects: ['techshop'] },
  { name: { en: 'PHP', fr: 'PHP' }, projects: ['iit-clubs'] },
];
