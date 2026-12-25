import { Text, same, t } from './text';

export const LINKS = {
  email: 'radhwentrabelsi10@gmail.com',
  linkedin: 'https://www.linkedin.com/in/radhwen-trabelsi',
  github: 'https://github.com/RadhwenT',
  /** Un CV par langue du site, sans adresse, téléphone ni date de naissance. */
  cv: {
    en: 'cv/CV_Radhwen_Trabelsi_EN.pdf',
    fr: 'cv/CV_Radhwen_Trabelsi_FR.pdf',
    it: 'cv/CV_Radhwen_Trabelsi_IT.pdf',
    de: 'cv/CV_Radhwen_Trabelsi_DE.pdf',
    es: 'cv/CV_Radhwen_Trabelsi_ES.pdf',
  } satisfies Text,
  /** Plan d'études officiel : il existe en français et en anglais. */
  plan: {
    ...same('docs/Study_Plan_IIT_EN.pdf'),
    fr: 'docs/Study_Plan_IIT_FR.pdf',
  } satisfies Text,
};

export interface Step {
  when: Text;
  title: Text;
  text?: Text;
  points: Text[];
}

/** Stages et emplois, du plus récent au plus ancien. */
export const WORK: Step[] = [
  {
    when: t(
      'From February 2027',
      'À partir de février 2027',
      'Da febbraio 2027',
      'Ab Februar 2027',
      'Desde febrero de 2027',
    ),
    title: t(
      'Final-year intern, Sopra HR Software',
      'Stagiaire de fin d’études, Sopra HR Software',
      'Tirocinante di fine studi, Sopra HR Software',
      'Praktikant für die Abschlussarbeit, Sopra HR Software',
      'Becario de fin de estudios, Sopra HR Software',
    ),
    text: t(
      'Design and development of a multi-agent AI system around HR Access, a human resources management solution. Team of two students, supervised by an engineer.',
      'Conception et développement d’un système multi-agents IA autour de HR Access, une solution de gestion des ressources humaines. Équipe de deux étudiants, encadrée par un ingénieur.',
      'Progettazione e sviluppo di un sistema multi-agente di IA intorno a HR Access, una soluzione per la gestione delle risorse umane. Squadra di due studenti, seguita da un ingegnere.',
      'Konzeption und Entwicklung eines KI-Multi-Agenten-Systems rund um HR Access, eine Lösung für das Personalmanagement. Team aus zwei Studierenden, betreut von einem Ingenieur.',
      'Diseño y desarrollo de un sistema multiagente de IA en torno a HR Access, una solución de gestión de recursos humanos. Equipo de dos estudiantes, supervisado por un ingeniero.',
    ),
    points: [
      t(
        'Specialised agents that look up the documentation before answering (retrieval-augmented generation, RAG).',
        'Des agents spécialisés qui consultent la documentation avant de répondre (génération augmentée par la recherche, RAG).',
        'Agenti specializzati che consultano la documentazione prima di rispondere (generazione aumentata dal recupero, RAG).',
        'Spezialisierte Agenten, die vor der Antwort in der Dokumentation nachschlagen (Retrieval-Augmented Generation, RAG).',
        'Agentes especializados que consultan la documentación antes de responder (generación aumentada por recuperación, RAG).',
      ),
    ],
  },
  {
    when: t('August 2026', 'Août 2026', 'Agosto 2026', 'August 2026', 'Agosto de 2026'),
    title: t(
      'Full-stack developer intern, VERMEG, Tunis',
      'Stagiaire développeur full stack, VERMEG, Tunis',
      'Tirocinante sviluppatore full stack, VERMEG, Tunisi',
      'Praktikant Full-Stack-Entwicklung, VERMEG, Tunis',
      'Becario desarrollador full stack, VERMEG, Túnez',
    ),
    text: t(
      'A software vendor for banking and insurance. I was supervised by a senior full-stack engineer and project manager.',
      'Un éditeur de logiciels pour la banque et l’assurance. J’étais encadré par un ingénieur full stack senior, également chef de projet.',
      'Un editore di software per banche e assicurazioni. Sono stato seguito da un ingegnere full stack senior, anche capo progetto.',
      'Ein Softwarehersteller für Banken und Versicherungen. Betreut wurde ich von einem erfahrenen Full-Stack-Ingenieur, der zugleich Projektleiter ist.',
      'Un editor de software para la banca y los seguros. Me supervisó un ingeniero full stack sénior, también jefe de proyecto.',
    ),
    points: [
      t(
        'Designed and built, from scratch, a web application that transforms and exchanges data between a business software package and external systems.',
        'Conception et développement, de zéro, d’une application web qui transforme et échange des données entre un progiciel métier et des systèmes externes.',
        'Progettazione e sviluppo, da zero, di un’applicazione web che trasforma e scambia dati tra un software gestionale e sistemi esterni.',
        'Konzeption und Entwicklung einer Webanwendung von Grund auf, die Daten zwischen einer Fachsoftware und externen Systemen transformiert und austauscht.',
        'Diseño y desarrollo, desde cero, de una aplicación web que transforma e intercambia datos entre un software de gestión y sistemas externos.',
      ),
      t(
        'Worked on the whole cycle: needs, architecture, development, containers and delivery, with regular reviews.',
        'Travail sur tout le cycle : besoin, architecture, développement, conteneurs et livraison, avec des points réguliers.',
        'Lavoro su tutto il ciclo: requisiti, architettura, sviluppo, container e consegna, con revisioni regolari.',
        'Arbeit am gesamten Zyklus: Anforderungen, Architektur, Entwicklung, Container und Auslieferung, mit regelmäßigen Besprechungen.',
        'Trabajo en todo el ciclo: necesidades, arquitectura, desarrollo, contenedores y entrega, con revisiones regulares.',
      ),
      t(
        'Presented the result at the end of the month. The project was approved.',
        'Présentation du résultat à la fin du mois. Le projet a été validé.',
        'Presentazione del risultato a fine mese. Il progetto è stato approvato.',
        'Präsentation des Ergebnisses am Monatsende. Das Projekt wurde abgenommen.',
        'Presentación del resultado a final de mes. El proyecto fue aprobado.',
      ),
      t(
        'Spring Boot, Angular, PostgreSQL, Docker and Git.',
        'Spring Boot, Angular, PostgreSQL, Docker et Git.',
        'Spring Boot, Angular, PostgreSQL, Docker e Git.',
        'Spring Boot, Angular, PostgreSQL, Docker und Git.',
        'Spring Boot, Angular, PostgreSQL, Docker y Git.',
      ),
    ],
  },
  {
    when: t('Currently', 'Actuellement', 'Attualmente', 'Aktuell', 'Actualmente'),
    title: t(
      'Private tutor, mathematics and computer science, Sfax',
      'Cours particuliers, mathématiques et informatique, Sfax',
      'Lezioni private, matematica e informatica, Sfax',
      'Nachhilfe, Mathematik und Informatik, Sfax',
      'Clases particulares, matemáticas e informática, Sfax',
    ),
    text: t(
      'I teach secondary school pupils.',
      'J’enseigne à des élèves du secondaire.',
      'Insegno a studenti delle scuole superiori.',
      'Ich unterrichte Schülerinnen und Schüler der Sekundarstufe.',
      'Doy clase a alumnos de secundaria.',
    ),
    points: [],
  },
  {
    when: t('2022 to 2023', '2022 à 2023', 'Dal 2022 al 2023', '2022 bis 2023', 'De 2022 a 2023'),
    title: t(
      'Administrative officer, Sowaco (textile manufacturing), Sfax',
      'Agent administratif, Sowaco (confection textile), Sfax',
      'Impiegato amministrativo, Sowaco (confezione tessile), Sfax',
      'Verwaltungsangestellter, Sowaco (Textilherstellung), Sfax',
      'Auxiliar administrativo, Sowaco (confección textil), Sfax',
    ),
    points: [
      t(
        'Contact for customers and suppliers, following orders and deadlines until they closed.',
        'Interlocuteur des clients et des fournisseurs, avec un suivi des commandes et des délais jusqu’à leur clôture.',
        'Referente per clienti e fornitori, con il monitoraggio di ordini e scadenze fino alla chiusura.',
        'Ansprechpartner für Kunden und Lieferanten, mit Verfolgung der Aufträge und Fristen bis zum Abschluss.',
        'Interlocutor de clientes y proveedores, con seguimiento de los pedidos y los plazos hasta su cierre.',
      ),
      t(
        'Coordinated administrative files between management, customers and suppliers.',
        'Coordination des dossiers administratifs entre la direction, les clients et les fournisseurs.',
        'Coordinamento delle pratiche amministrative tra direzione, clienti e fornitori.',
        'Koordination der Verwaltungsvorgänge zwischen Geschäftsleitung, Kunden und Lieferanten.',
        'Coordinación de los expedientes administrativos entre la dirección, los clientes y los proveedores.',
      ),
      t(
        'What I kept from it: coordination, customer relations, managing risk and time.',
        'Ce que j’en garde : la coordination, la relation client, la gestion des risques et du temps.',
        'Cosa mi è rimasto: il coordinamento, la relazione con i clienti, la gestione dei rischi e del tempo.',
        'Was ich mitgenommen habe: Koordination, Kundenbeziehungen, Risiko- und Zeitmanagement.',
        'Lo que me llevo: la coordinación, la relación con el cliente, la gestión de riesgos y del tiempo.',
      ),
    ],
  },
  {
    when: t('2019 to 2021', '2019 à 2021', 'Dal 2019 al 2021', '2019 bis 2021', 'De 2019 a 2021'),
    title: t(
      'Administrative officer, Biogaz (gas cylinder sales), Sfax',
      'Agent administratif, Biogaz (vente de bouteilles de gaz), Sfax',
      'Impiegato amministrativo, Biogaz (vendita di bombole di gas), Sfax',
      'Verwaltungsangestellter, Biogaz (Verkauf von Gasflaschen), Sfax',
      'Auxiliar administrativo, Biogaz (venta de bombonas de gas), Sfax',
    ),
    points: [
      t(
        'Handled customer requests, orders, deliveries and complaints.',
        'Traitement des demandes, des commandes, des livraisons et des réclamations des clients.',
        'Gestione di richieste, ordini, consegne e reclami dei clienti.',
        'Bearbeitung von Anfragen, Bestellungen, Lieferungen und Reklamationen der Kunden.',
        'Gestión de las solicitudes, los pedidos, las entregas y las reclamaciones de los clientes.',
      ),
      t(
        'Followed sales and invoicing, and planned each day to meet delivery times.',
        'Suivi des ventes et de la facturation, et planification de chaque journée pour tenir les délais de livraison.',
        'Gestione delle vendite e della fatturazione, e pianificazione di ogni giornata per rispettare i tempi di consegna.',
        'Begleitung von Verkauf und Rechnungsstellung sowie tägliche Planung, um die Liefertermine einzuhalten.',
        'Seguimiento de las ventas y la facturación, y planificación de cada día para cumplir los plazos de entrega.',
      ),
      t(
        'What I kept from it: a sense of responsibility.',
        'Ce que j’en garde : le sens des responsabilités.',
        'Cosa mi è rimasto: il senso di responsabilità.',
        'Was ich mitgenommen habe: Verantwortungsbewusstsein.',
        'Lo que me llevo: el sentido de la responsabilidad.',
      ),
    ],
  },
];

/** Études, de la plus récente à la plus ancienne. */
export const EDUCATION: Step[] = [
  {
    when: t('Since 2024', 'Depuis 2024', 'Dal 2024', 'Seit 2024', 'Desde 2024'),
    title: t(
      'Bachelor’s degree in software engineering and information systems, IIT Sfax',
      'Licence en génie logiciel et systèmes d’information, IIT Sfax',
      'Laurea triennale in ingegneria del software e sistemi informativi, IIT Sfax',
      'Bachelor in Software Engineering und Informationssysteme, IIT Sfax',
      'Grado en ingeniería de software y sistemas de información, IIT Sfax',
    ),
    text: t(
      'From 12th of 184 students to 1st of 156 in one year.',
      'De la 12e place sur 184 à la 1re sur 156 en un an.',
      'Dal 12° posto su 184 al 1° su 156 in un anno.',
      'In einem Jahr von Platz 12 von 184 auf Platz 1 von 156.',
      'Del puesto 12.º de 184 al 1.º de 156 en un año.',
    ),
    points: [
      t(
        'First year, 2024-2025: 15.48/20, high honours, 12th of 184.',
        'Première année, 2024-2025 : 15,48/20, mention Bien, 12e sur 184.',
        'Primo anno, 2024-2025: 15,48/20, giudizio distinto, 12° su 184.',
        'Erstes Studienjahr, 2024-2025: 15,48/20, Prädikat gut, Platz 12 von 184.',
        'Primer curso, 2024-2025: 15,48/20, notable, 12.º de 184.',
      ),
      t(
        'Second year, 2025-2026: 17.97/20, highest honours, 1st of 156.',
        'Deuxième année, 2025-2026 : 17,97/20, mention Très Bien, 1er sur 156.',
        'Secondo anno, 2025-2026: 17,97/20, giudizio ottimo, 1° su 156.',
        'Zweites Studienjahr, 2025-2026: 17,97/20, Prädikat sehr gut, Platz 1 von 156.',
        'Segundo curso, 2025-2026: 17,97/20, sobresaliente, 1.º de 156.',
      ),
      t(
        'Third year, 2026-2027: in progress.',
        'Troisième année, 2026-2027 : en cours.',
        'Terzo anno, 2026-2027: in corso.',
        'Drittes Studienjahr, 2026-2027: läuft.',
        'Tercer curso, 2026-2027: en marcha.',
      ),
    ],
  },
  {
    when: t('2017 to 2018', '2017 à 2018', 'Dal 2017 al 2018', '2017 bis 2018', 'De 2017 a 2018'),
    title: t(
      'One year of management studies, FSEG Sfax',
      'Une année de sciences de gestion, FSEG Sfax',
      'Un anno di scienze della gestione, FSEG Sfax',
      'Ein Jahr Betriebswirtschaft, FSEG Sfax',
      'Un año de ciencias de la gestión, FSEG Sfax',
    ),
    text: t(
      'Economics, accounting and management.',
      'Économie, comptabilité et management.',
      'Economia, contabilità e gestione.',
      'Volkswirtschaft, Rechnungswesen und Management.',
      'Economía, contabilidad y gestión.',
    ),
    points: [],
  },
  {
    when: same('2017'),
    title: t(
      'Baccalaureate in mathematics, Habib Maazoun High School, Sfax',
      'Baccalauréat en mathématiques, lycée Habib Maazoun, Sfax',
      'Maturità a indirizzo matematico, liceo Habib Maazoun, Sfax',
      'Abitur (Baccalauréat), Schwerpunkt Mathematik, Gymnasium Habib Maazoun, Sfax',
      'Bachillerato, sección de matemáticas, instituto Habib Maazoun, Sfax',
    ),
    text: t(
      'Mathematics, physics, computer science, with Spanish as an option.',
      'Mathématiques, physique, informatique, avec l’espagnol en option.',
      'Matematica, fisica, informatica, con lo spagnolo come opzione.',
      'Mathematik, Physik, Informatik, mit Spanisch als Wahlfach.',
      'Matemáticas, física, informática, con español como optativa.',
    ),
    points: [],
  },
];

/** Niveaux du cadre européen, dans l'ordre : écouter, lire, parler, échanger, écrire. */
export const LANGUAGES: { name: Text; levels: string[]; proof?: Text }[] = [
  {
    name: t('French', 'Français', 'Francese', 'Französisch', 'Francés'),
    levels: ['C2', 'C1', 'B2', 'B2', 'B2'],
    proof: t(
      'C1 at the TCF, 572/699, November 2026',
      'C1 au TCF, 572/699, novembre 2026',
      'C1 al TCF, 572/699, novembre 2026',
      'C1 im TCF, 572/699, November 2026',
      'C1 en el TCF, 572/699, noviembre de 2026',
    ),
  },
  {
    name: t('English', 'Anglais', 'Inglese', 'Englisch', 'Inglés'),
    levels: ['B2', 'B2', 'B2', 'B2', 'B2'],
    proof: t(
      'B2 at the IELTS Academic, 6.0/9, December 2026',
      'B2 à l’IELTS Academic, 6.0/9, décembre 2026',
      'B2 all’IELTS Academic, 6.0/9, dicembre 2026',
      'B2 im IELTS Academic, 6.0/9, Dezember 2026',
      'B2 en el IELTS Academic, 6.0/9, diciembre de 2026',
    ),
  },
  {
    name: t('Spanish', 'Espagnol', 'Spagnolo', 'Spanisch', 'Español'),
    levels: ['A2', 'A2', 'A2', 'A2', 'A2'],
  },
];
