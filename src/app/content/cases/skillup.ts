import { same, t } from '../text';
import { CaseStudy } from '../types';
import { shot } from './shot';

export const skillup: CaseStudy = {
  context: t(
    'Web frameworks course, IIT, 2026',
    'Module Frameworks Web, IIT, 2026',
    'Corso di Framework web, IIT, 2026',
    'Kurs Web-Frameworks, IIT, 2026',
    'Asignatura de Frameworks web, IIT, 2026',
  ),
  team: t('Two students', 'Deux étudiants', 'Due studenti', 'Zwei Studierende', 'Dos estudiantes'),
  stack: ['React 19', 'Vite', 'React Router', 'Gemini API', 'Open Library API'],
  numbers: [
    {
      value: same('6'),
      label: t(
        'pages, on a phone as on a computer',
        'pages, sur téléphone comme sur ordinateur',
        'pagine, su telefono e su computer',
        'Seiten, auf Smartphone und Computer',
        'páginas, en teléfono y en ordenador',
      ),
    },
    {
      value: same('3'),
      label: t(
        'levels of explanation',
        'niveaux d’explication',
        'livelli di spiegazione',
        'Erklärungsniveaus',
        'niveles de explicación',
      ),
    },
    {
      value: same('0'),
      label: t(
        'accounts to create',
        'compte à créer',
        'account da creare',
        'Konten nötig',
        'cuentas que crear',
      ),
    },
  ],
  problem: t(
    'Revising means switching between a search engine, a to-do list and a chatbot. SkillUp puts the three in one place.',
    'Réviser oblige à passer d’un moteur de recherche à une liste de tâches, puis à un chatbot. SkillUp réunit les trois.',
    'Studiare significa passare da un motore di ricerca a una lista di attività, poi a un chatbot. SkillUp riunisce i tre in un solo posto.',
    'Beim Lernen wechselt man ständig zwischen Suchmaschine, Aufgabenliste und Chatbot. SkillUp bringt alle drei an einen Ort.',
    'Estudiar obliga a pasar de un buscador a una lista de tareas y luego a un chatbot. SkillUp reúne los tres en un solo lugar.',
  ),
  how: [
    t(
      'Books come from the public Open Library catalogue, with search, filters and favourites.',
      'Les livres viennent du catalogue public Open Library, avec recherche, filtres et favoris.',
      'I libri vengono dal catalogo pubblico Open Library, con ricerca, filtri e preferiti.',
      'Die Bücher stammen aus dem öffentlichen Katalog Open Library, mit Suche, Filtern und Favoriten.',
      'Los libros vienen del catálogo público Open Library, con búsqueda, filtros y favoritos.',
    ),
    t(
      'Study tasks have due dates and an overall progress bar.',
      'Les tâches de révision ont une échéance et une barre de progression globale.',
      'Le attività di studio hanno una scadenza e una barra di avanzamento generale.',
      'Lernaufgaben haben Fristen und einen Balken für den Gesamtfortschritt.',
      'Las tareas de estudio tienen fecha límite y una barra de progreso general.',
    ),
    t(
      'The assistant answers for a beginner, intermediate or advanced level, and an answer becomes a task in one click.',
      'L’assistant répond à un niveau débutant, intermédiaire ou avancé, et une réponse devient une tâche en un clic.',
      'L’assistente risponde a livello principiante, intermedio o avanzato, e una risposta diventa un’attività con un clic.',
      'Der Assistent antwortet auf Einsteiger-, Mittelstufen- oder Profi-Niveau, und aus einer Antwort wird mit einem Klick eine Aufgabe.',
      'El asistente responde en nivel principiante, intermedio o avanzado, y una respuesta se convierte en tarea con un clic.',
    ),
  ],
  choices: [
    {
      title: t('No account', 'Pas de compte', 'Nessun account', 'Kein Konto', 'Sin cuenta'),
      text: t(
        'Everything is saved in the browser, so the app works as soon as it opens.',
        'Tout est enregistré dans le navigateur : l’application fonctionne dès l’ouverture.',
        'Tutto è salvato nel browser, quindi l’app funziona appena si apre.',
        'Alles wird im Browser gespeichert, daher funktioniert die App sofort nach dem Öffnen.',
        'Todo se guarda en el navegador, así que la aplicación funciona nada más abrirla.',
      ),
    },
    {
      title: t(
        'Plan for failure',
        'Prévoir l’échec',
        'Prevedere gli errori',
        'Fehler einplanen',
        'Prever los fallos',
      ),
      text: t(
        'Loading, empty and error states are designed for each call to an outside service.',
        'Les états de chargement, vides et d’erreur sont prévus pour chaque appel à un service externe.',
        'Gli stati di caricamento, vuoti e di errore sono previsti per ogni chiamata a un servizio esterno.',
        'Lade-, Leer- und Fehlerzustände sind für jeden Aufruf eines externen Dienstes gestaltet.',
        'Los estados de carga, vacíos y de error están previstos para cada llamada a un servicio externo.',
      ),
    },
  ],
  result: t(
    'Six pages that work on a phone, a tablet and a computer, in light and dark mode.',
    'Six pages qui fonctionnent sur téléphone, tablette et ordinateur, en mode clair et sombre.',
    'Sei pagine che funzionano su telefono, tablet e computer, in modalità chiara e scura.',
    'Sechs Seiten, die auf Smartphone, Tablet und Computer funktionieren, im hellen und im dunklen Modus.',
    'Seis páginas que funcionan en teléfono, tableta y ordenador, en modo claro y oscuro.',
  ),
  limits: t(
    'The AI key sits in the browser, which is fine for a course but not for a public site. I would move those calls to a small server.',
    'La clé de l’IA est dans le navigateur, ce qui convient à un cours mais pas à un site public. Je déplacerais ces appels vers un petit serveur.',
    'La chiave dell’IA è nel browser: va bene per un corso, non per un sito pubblico. Sposterei quelle chiamate su un piccolo server.',
    'Der KI-Schlüssel liegt im Browser: für einen Kurs in Ordnung, nicht aber für eine öffentliche Website. Ich würde diese Aufrufe auf einen kleinen Server verlagern.',
    'La clave de la IA está en el navegador: vale para una asignatura, pero no para un sitio público. Pasaría esas llamadas a un pequeño servidor.',
  ),
  shots: [
    shot(
      'skillup-1',
      1600,
      1000,
      t(
        'Home page, with progress and due dates',
        'L’accueil, avec la progression et les échéances',
        'La pagina iniziale, con progressi e scadenze',
        'Die Startseite mit Fortschritt und Fristen',
        'La página de inicio, con el progreso y las fechas límite',
      ),
    ),
    shot(
      'skillup-2',
      1600,
      1000,
      t(
        'Study tasks',
        'Les tâches de révision',
        'Le attività di studio',
        'Die Lernaufgaben',
        'Las tareas de estudio',
      ),
    ),
    shot(
      'skillup-3',
      1600,
      1000,
      t(
        'The same home page in dark mode',
        'Le même accueil en mode sombre',
        'La stessa pagina iniziale in modalità scura',
        'Dieselbe Startseite im dunklen Modus',
        'La misma página de inicio en modo oscuro',
      ),
    ),
  ],
};
