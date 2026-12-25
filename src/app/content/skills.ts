import { Text, same, t } from './text';

/** Compétence et projets (slugs) qui la prouvent. */
export const SKILLS: { name: Text; projects: string[] }[] = [
  { name: same('Java'), projects: ['medibook', 'data-transformer', 'edumanager', 'vulntrack'] },
  { name: same('Spring Boot'), projects: ['medibook', 'data-transformer', 'vulntrack'] },
  { name: same('Machine learning, Python'), projects: ['medtwin', 'zero-fuite'] },
  {
    name: t(
      'Generative AI (API)',
      'IA générative (API)',
      'IA generativa (API)',
      'Generative KI (API)',
      'IA generativa (API)',
    ),
    projects: ['skillup'],
  },
  {
    name: t(
      'Angular or React',
      'Angular ou React',
      'Angular o React',
      'Angular oder React',
      'Angular o React',
    ),
    projects: ['medtwin', 'medibook', 'data-transformer', 'skillup'],
  },
  {
    name: t('Microservices', 'Microservices', 'Microservizi', 'Microservices', 'Microservicios'),
    projects: ['medibook', 'vulntrack'],
  },
  {
    name: t(
      'SQL databases',
      'Bases de données SQL',
      'Database SQL',
      'SQL-Datenbanken',
      'Bases de datos SQL',
    ),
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
  { name: same('MongoDB'), projects: ['medibook', 'vulntrack'] },
  {
    name: t(
      'Automated tests',
      'Tests automatisés',
      'Test automatici',
      'Automatisierte Tests',
      'Pruebas automatizadas',
    ),
    projects: ['medtwin', 'medibook', 'data-transformer', 'edumanager', 'techshop', 'iit-clubs'],
  },
  {
    name: t(
      'Continuous integration',
      'Intégration continue',
      'Integrazione continua',
      'Kontinuierliche Integration',
      'Integración continua',
    ),
    projects: ['medtwin', 'data-transformer', 'edumanager', 'techshop', 'iit-clubs'],
  },
  { name: same('C#, ASP.NET Core'), projects: ['techshop'] },
  { name: same('PHP'), projects: ['iit-clubs'] },
];

/** Toutes les compétences, par famille. */
export const TOOLKIT: { name: Text; items: Text }[] = [
  {
    name: t('Programming languages', 'Langages', 'Linguaggi', 'Programmiersprachen', 'Lenguajes'),
    items: same('Java, Python, C#, TypeScript, JavaScript, PHP, SQL'),
  },
  {
    name: t('Frameworks', 'Frameworks', 'Framework', 'Frameworks', 'Frameworks'),
    items: same('Spring Boot, Spring Cloud, ASP.NET Core MVC, Angular, React, Flutter, JavaFX'),
  },
  {
    name: t('Databases', 'Bases de données', 'Database', 'Datenbanken', 'Bases de datos'),
    items: t(
      'PostgreSQL, Oracle, SQL Server, MySQL, MariaDB, MongoDB, database modelling',
      'PostgreSQL, Oracle, SQL Server, MySQL, MariaDB, MongoDB, modélisation',
      'PostgreSQL, Oracle, SQL Server, MySQL, MariaDB, MongoDB, modellazione',
      'PostgreSQL, Oracle, SQL Server, MySQL, MariaDB, MongoDB, Datenbankmodellierung',
      'PostgreSQL, Oracle, SQL Server, MySQL, MariaDB, MongoDB, modelado',
    ),
  },
  {
    name: t(
      'Artificial intelligence',
      'Intelligence artificielle',
      'Intelligenza artificiale',
      'Künstliche Intelligenz',
      'Inteligencia artificial',
    ),
    items: t(
      'scikit-learn, pandas, NumPy, Jupyter, Hugging Face Transformers, LangChain, retrieval-augmented generation (RAG), local models with Ollama, Gemini API, prompt engineering, Streamlit',
      'scikit-learn, pandas, NumPy, Jupyter, Hugging Face Transformers, LangChain, génération augmentée par recherche (RAG), modèles locaux avec Ollama, API Gemini, prompt engineering, Streamlit',
      'scikit-learn, pandas, NumPy, Jupyter, Hugging Face Transformers, LangChain, generazione aumentata dal recupero (RAG), modelli locali con Ollama, API Gemini, prompt engineering, Streamlit',
      'scikit-learn, pandas, NumPy, Jupyter, Hugging Face Transformers, LangChain, Retrieval-Augmented Generation (RAG), lokale Modelle mit Ollama, Gemini-API, Prompt Engineering, Streamlit',
      'scikit-learn, pandas, NumPy, Jupyter, Hugging Face Transformers, LangChain, generación aumentada por recuperación (RAG), modelos locales con Ollama, API Gemini, prompt engineering, Streamlit',
    ),
  },
  {
    name: t('Data and cloud', 'Data et cloud', 'Dati e cloud', 'Daten und Cloud', 'Datos y nube'),
    items: t(
      'Data warehouses, ETL, OLAP, business intelligence, Hadoop, XML and JSON, virtualisation and cloud',
      'Entrepôts de données, ETL, OLAP, business intelligence, Hadoop, XML et JSON, virtualisation et cloud',
      'Data warehouse, ETL, OLAP, business intelligence, Hadoop, XML e JSON, virtualizzazione e cloud',
      'Data Warehouses, ETL, OLAP, Business Intelligence, Hadoop, XML und JSON, Virtualisierung und Cloud',
      'Almacenes de datos, ETL, OLAP, inteligencia de negocio, Hadoop, XML y JSON, virtualización y nube',
    ),
  },
  {
    name: t('Architecture', 'Architecture', 'Architettura', 'Architektur', 'Arquitectura'),
    items: t(
      'Microservices, REST APIs, web services (SOA), UML design',
      'Microservices, API REST, services web (SOA), conception UML',
      'Microservizi, API REST, servizi web (SOA), progettazione UML',
      'Microservices, REST-APIs, Webservices (SOA), UML-Entwurf',
      'Microservicios, API REST, servicios web (SOA), diseño UML',
    ),
  },
  {
    name: t(
      'Quality and tools',
      'Qualité et outils',
      'Qualità e strumenti',
      'Qualität und Werkzeuge',
      'Calidad y herramientas',
    ),
    items: t(
      'JUnit, xUnit, Testcontainers, Postman, Swagger and OpenAPI, GitHub Actions, Docker, Git, Maven, Linux (Ubuntu, Debian)',
      'JUnit, xUnit, Testcontainers, Postman, Swagger et OpenAPI, GitHub Actions, Docker, Git, Maven, Linux (Ubuntu, Debian)',
      'JUnit, xUnit, Testcontainers, Postman, Swagger e OpenAPI, GitHub Actions, Docker, Git, Maven, Linux (Ubuntu, Debian)',
      'JUnit, xUnit, Testcontainers, Postman, Swagger und OpenAPI, GitHub Actions, Docker, Git, Maven, Linux (Ubuntu, Debian)',
      'JUnit, xUnit, Testcontainers, Postman, Swagger y OpenAPI, GitHub Actions, Docker, Git, Maven, Linux (Ubuntu, Debian)',
    ),
  },
  {
    name: t(
      'Working methods',
      'Méthodes de travail',
      'Metodi di lavoro',
      'Arbeitsmethoden',
      'Métodos de trabajo',
    ),
    items: same('Scrum, Kanban'),
  },
];
