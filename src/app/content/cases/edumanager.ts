import { same, t } from '../text';
import { CaseStudy } from '../types';
import { shot } from './shot';

export const edumanager: CaseStudy = {
  context: t(
    'Second-year integrated project, IIT',
    'Projet fédéré de 2e année, IIT',
    'Progetto integrato del 2° anno, IIT',
    'Integriertes Projekt im 2. Studienjahr, IIT',
    'Proyecto integrador de 2.º curso, IIT',
  ),
  team: t(
    'School project',
    'Projet d’études',
    'Progetto universitario',
    'Studienprojekt',
    'Proyecto universitario',
  ),
  stack: ['Java 21', 'JavaFX', 'Oracle', 'JDBC', 'Maven', 'JUnit 5', 'Docker'],
  numbers: [
    {
      value: same('20/20'),
      label: t(
        'grade of the project',
        'note du projet',
        'voto del progetto',
        'Bewertung des Projekts',
        'nota del proyecto',
      ),
    },
    {
      value: same('4'),
      label: t(
        'roles, each with a workspace',
        'rôles, chacun avec son espace',
        'ruoli, ognuno con il suo spazio',
        'Rollen, jede mit eigenem Bereich',
        'roles, cada uno con su espacio',
      ),
    },
    {
      value: same('32'),
      label: t(
        'tests on a real Oracle database',
        'tests sur une vraie base Oracle',
        'test su un vero database Oracle',
        'Tests mit einer echten Oracle-Datenbank',
        'pruebas en una base Oracle real',
      ),
    },
  ],
  problem: t(
    'In a private primary school, enrolments, classes, grades and payments depend on one another, but different people handle them. Each one needs their own view of the same data.',
    'Dans une école primaire privée, les inscriptions, les classes, les notes et les paiements dépendent les uns des autres, mais des personnes différentes s’en occupent. Chacune a besoin de sa vue sur les mêmes données.',
    'In una scuola primaria privata, iscrizioni, classi, voti e pagamenti dipendono gli uni dagli altri, ma se ne occupano persone diverse. Ognuna ha bisogno della propria vista sugli stessi dati.',
    'In einer privaten Grundschule hängen Einschreibungen, Klassen, Noten und Zahlungen voneinander ab, aber verschiedene Personen kümmern sich darum. Jede braucht ihre eigene Sicht auf dieselben Daten.',
    'En una escuela primaria privada, las matrículas, las clases, las notas y los pagos dependen unos de otros, pero los gestionan personas distintas. Cada una necesita su propia vista de los mismos datos.',
  ),
  how: [
    t(
      'The principal opens the school year and follows enrolment and revenue.',
      'Le directeur ouvre l’année scolaire et suit les effectifs et les recettes.',
      'Il dirigente apre l’anno scolastico e segue iscritti ed entrate.',
      'Die Schulleitung eröffnet das Schuljahr und verfolgt Schülerzahlen und Einnahmen.',
      'La dirección abre el curso escolar y sigue las matrículas y los ingresos.',
    ),
    t(
      'The administrator enrols pupils, fills classes of 20 at most and assigns teachers. Conflicts are detected.',
      'L’administrateur inscrit les élèves, remplit des classes de 20 au maximum et affecte les enseignants. Les conflits sont détectés.',
      'L’amministrazione iscrive gli alunni, forma classi di 20 al massimo e assegna gli insegnanti. I conflitti vengono rilevati.',
      'Die Verwaltung schreibt Schüler ein, füllt Klassen mit höchstens 20 Kindern und teilt Lehrkräfte zu. Konflikte werden erkannt.',
      'La administración matricula a los alumnos, llena clases de 20 como máximo y asigna a los docentes. Los conflictos se detectan.',
    ),
    t(
      'Teachers enter grades by term, and finance records payments and what is left to pay.',
      'Les enseignants saisissent les notes par trimestre, et le financier enregistre les paiements et le reste à payer.',
      'Gli insegnanti inseriscono i voti per trimestre, e la finanza registra i pagamenti e quanto resta da pagare.',
      'Lehrkräfte tragen die Noten pro Trimester ein, und die Finanzabteilung erfasst Zahlungen und offene Beträge.',
      'Los docentes introducen las notas por trimestre, y finanzas registra los pagos y lo que queda por pagar.',
    ),
  ],
  choices: [
    {
      title: t(
        'Separate the layers',
        'Séparer les couches',
        'Separare i livelli',
        'Schichten trennen',
        'Separar las capas',
      ),
      text: t(
        'Screens, data access and models live apart, so a change in one does not spread to the others.',
        'Les écrans, l’accès aux données et les modèles sont séparés, pour qu’un changement ne se propage pas.',
        'Schermate, accesso ai dati e modelli sono separati, così una modifica non si propaga agli altri.',
        'Ansichten, Datenzugriff und Modelle sind getrennt, damit sich eine Änderung nicht auf die anderen ausbreitet.',
        'Las pantallas, el acceso a datos y los modelos están separados, para que un cambio no se propague a los demás.',
      ),
    },
    {
      title: t(
        'Protect accounts',
        'Protéger les comptes',
        'Proteggere gli account',
        'Konten schützen',
        'Proteger las cuentas',
      ),
      text: t(
        'Passwords are hashed with a salt, queries are parameterised, and the database credentials stay out of the code.',
        'Les mots de passe sont hachés avec un sel, les requêtes sont paramétrées, et les identifiants de la base restent hors du code.',
        'Le password sono salvate come hash con un sale, le query sono parametrizzate e le credenziali del database restano fuori dal codice.',
        'Passwörter werden mit Salt gehasht, Abfragen sind parametrisiert, und die Zugangsdaten der Datenbank stehen nicht im Code.',
        'Las contraseñas se guardan con hash y sal, las consultas son parametrizadas y las credenciales de la base de datos quedan fuera del código.',
      ),
    },
    {
      title: t(
        'Create the database by itself',
        'Créer la base toute seule',
        'Un database che si crea da solo',
        'Die Datenbank legt sich selbst an',
        'Una base de datos que se crea sola',
      ),
      text: t(
        'On first launch, the application builds its own tables. Nothing to install by hand.',
        'Au premier lancement, l’application crée ses propres tables. Rien à installer à la main.',
        'Al primo avvio, l’applicazione crea le proprie tabelle. Niente da installare a mano.',
        'Beim ersten Start legt die Anwendung ihre Tabellen selbst an. Nichts muss von Hand eingerichtet werden.',
        'En el primer arranque, la aplicación crea sus propias tablas. No hay nada que instalar a mano.',
      ),
    },
  ],
  result: t(
    'The project was graded 20/20. I went back to it afterwards to add 32 tests that run against a real Oracle database on every push.',
    'Le projet a été noté 20/20. J’y suis revenu ensuite pour ajouter 32 tests qui tournent sur une vraie base Oracle à chaque push.',
    'Il progetto ha ottenuto 20/20. Ci sono tornato dopo per aggiungere 32 test che girano su un vero database Oracle a ogni push.',
    'Das Projekt wurde mit 20/20 bewertet. Danach habe ich 32 Tests ergänzt, die bei jedem Push gegen eine echte Oracle-Datenbank laufen.',
    'El proyecto obtuvo un 20/20. Después volví a él para añadir 32 pruebas que se ejecutan en una base de datos Oracle real en cada push.',
  ),
  limits: t(
    'It is a desktop application, so it must be installed on each computer. A web version would let parents follow grades and payments.',
    'C’est une application de bureau : il faut l’installer sur chaque poste. Une version web permettrait aux parents de suivre les notes et les paiements.',
    'È un’applicazione desktop, quindi va installata su ogni computer. Una versione web permetterebbe ai genitori di seguire voti e pagamenti.',
    'Es ist eine Desktop-Anwendung, sie muss also auf jedem Rechner installiert werden. Mit einer Webversion könnten Eltern Noten und Zahlungen verfolgen.',
    'Es una aplicación de escritorio, así que hay que instalarla en cada ordenador. Una versión web permitiría a los padres seguir las notas y los pagos.',
  ),
  shots: [
    shot(
      'edumanager-1',
      1600,
      975,
      t(
        'The principal’s dashboard',
        'Le tableau de bord du directeur',
        'La dashboard del dirigente',
        'Das Dashboard der Schulleitung',
        'El panel de la dirección',
      ),
    ),
    shot(
      'edumanager-2',
      1600,
      974,
      t(
        'Pupil records, for the administrator',
        'Les fiches élèves, pour l’administrateur',
        'Le schede degli alunni, per l’amministrazione',
        'Die Schülerakten, für die Verwaltung',
        'Las fichas de los alumnos, para la administración',
      ),
    ),
    shot(
      'edumanager-3',
      1600,
      977,
      t(
        'Entering grades, for a teacher',
        'La saisie des notes, pour un enseignant',
        'L’inserimento dei voti, per un insegnante',
        'Die Noteneingabe, für eine Lehrkraft',
        'La introducción de notas, para un docente',
      ),
    ),
  ],
};
