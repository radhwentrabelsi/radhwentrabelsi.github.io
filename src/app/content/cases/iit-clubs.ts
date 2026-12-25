import { same, t } from '../text';
import { CaseStudy } from '../types';
import { shot } from './shot';

export const iitClubs: CaseStudy = {
  context: t(
    'Second-year supervised project, IIT',
    'Projet tutoré de 2e année, IIT',
    'Progetto con tutor del 2° anno, IIT',
    'Betreutes Projekt im 2. Studienjahr, IIT',
    'Proyecto tutelado de 2.º curso, IIT',
  ),
  team: t(
    'Individual project',
    'Projet individuel',
    'Progetto individuale',
    'Einzelprojekt',
    'Proyecto individual',
  ),
  stack: ['PHP 8', 'MySQL', 'PDO', 'Bootstrap 5', 'Docker', 'GitHub Actions'],
  numbers: [
    {
      value: same('19'),
      label: t(
        'cases checked on every push',
        'cas vérifiés à chaque push',
        'casi verificati a ogni push',
        'Fälle, bei jedem Push geprüft',
        'casos comprobados en cada push',
      ),
    },
    {
      value: same('4'),
      label: t(
        'roles, from visitor to administrator',
        'rôles, du visiteur à l’administrateur',
        'ruoli, dal visitatore all’amministratore',
        'Rollen, vom Besucher bis zum Administrator',
        'roles, del visitante al administrador',
      ),
    },
    {
      value: same('1'),
      label: t(
        'approval before each publication',
        'validation avant chaque publication',
        'approvazione prima di ogni pubblicazione',
        'Freigabe vor jeder Veröffentlichung',
        'validación antes de cada publicación',
      ),
    },
  ],
  problem: t(
    'Club life at a university is scattered over message groups. A new student does not know which clubs exist or how to join one.',
    'La vie des clubs d’une université est éparpillée entre des groupes de messages. Un nouvel étudiant ne sait pas quels clubs existent ni comment les rejoindre.',
    'La vita dei club di un’università è sparsa tra gruppi di messaggi. Un nuovo studente non sa quali club esistono né come iscriversi.',
    'Das Clubleben einer Hochschule verteilt sich auf viele Chatgruppen. Neue Studierende wissen nicht, welche Clubs es gibt und wie man beitritt.',
    'La vida de los clubes de una universidad está repartida entre grupos de mensajes. Un estudiante nuevo no sabe qué clubes existen ni cómo unirse.',
  ),
  how: [
    t(
      'Visitors browse clubs and upcoming events.',
      'Les visiteurs parcourent les clubs et les événements à venir.',
      'I visitatori sfogliano i club e i prossimi eventi.',
      'Besucher stöbern in Clubs und kommenden Veranstaltungen.',
      'Los visitantes recorren los clubes y los próximos eventos.',
    ),
    t(
      'Students ask to join, sign up for events and chat within their clubs.',
      'Les étudiants demandent à adhérer, s’inscrivent aux événements et discutent dans leurs clubs.',
      'Gli studenti chiedono di aderire, si iscrivono agli eventi e chattano nei loro club.',
      'Studierende beantragen die Mitgliedschaft, melden sich zu Veranstaltungen an und chatten in ihren Clubs.',
      'Los estudiantes piden unirse, se inscriben en los eventos y chatean en sus clubes.',
    ),
    t(
      'Club leaders accept members, and an administrator approves each club and event before it appears.',
      'Les responsables acceptent les membres, et un administrateur valide chaque club et chaque événement avant sa publication.',
      'I responsabili accettano i membri, e un amministratore approva ogni club e ogni evento prima della pubblicazione.',
      'Clubleitungen nehmen Mitglieder auf, und ein Administrator gibt jeden Club und jede Veranstaltung vor der Veröffentlichung frei.',
      'Los responsables aceptan a los miembros, y un administrador aprueba cada club y cada evento antes de su publicación.',
    ),
  ],
  choices: [
    {
      title: t(
        'Check rights on every page',
        'Vérifier les droits sur chaque page',
        'Controllare i permessi su ogni pagina',
        'Rechte auf jeder Seite prüfen',
        'Comprobar los permisos en cada página',
      ),
      text: t(
        'Access is controlled on the server, and forms are protected against forged requests.',
        'L’accès est contrôlé côté serveur, et les formulaires sont protégés contre les requêtes falsifiées.',
        'L’accesso è controllato sul server, e i moduli sono protetti contro le richieste falsificate.',
        'Der Zugriff wird auf dem Server kontrolliert, und Formulare sind gegen gefälschte Anfragen geschützt.',
        'El acceso se controla en el servidor, y los formularios están protegidos contra peticiones falsificadas.',
      ),
    },
    {
      title: t(
        'Never trust an upload',
        'Ne jamais faire confiance à un fichier',
        'Mai fidarsi di un file caricato',
        'Keinem Upload vertrauen',
        'No confiar nunca en un archivo subido',
      ),
      text: t(
        'The real type of each image is checked, its name is replaced, and nothing can run in the upload folder.',
        'Le type réel de chaque image est vérifié, son nom est remplacé, et rien ne peut s’exécuter dans le dossier d’envoi.',
        'Il tipo reale di ogni immagine è verificato, il suo nome è sostituito e nulla può essere eseguito nella cartella di caricamento.',
        'Der echte Typ jedes Bildes wird geprüft, sein Name ersetzt, und im Upload-Ordner kann nichts ausgeführt werden.',
        'Se comprueba el tipo real de cada imagen, se sustituye su nombre y nada puede ejecutarse en la carpeta de subida.',
      ),
    },
  ],
  result: t(
    'A script drives the site like a browser and checks 19 cases on every push, from sign-in to moderation.',
    'Un script pilote le site comme un navigateur et vérifie 19 cas à chaque push, de la connexion à la modération.',
    'Uno script guida il sito come un browser e verifica 19 casi a ogni push, dal login alla moderazione.',
    'Ein Skript steuert die Website wie ein Browser und prüft bei jedem Push 19 Fälle, von der Anmeldung bis zur Moderation.',
    'Un script maneja el sitio como un navegador y comprueba 19 casos en cada push, del inicio de sesión a la moderación.',
  ),
  limits: t(
    'The chat needs a refresh to show new messages. I would use WebSockets.',
    'Il faut actualiser la page pour voir les nouveaux messages. J’utiliserais des WebSockets.',
    'Nella chat bisogna ricaricare la pagina per vedere i nuovi messaggi. Userei i WebSocket.',
    'Der Chat zeigt neue Nachrichten erst nach dem Neuladen. Ich würde WebSockets einsetzen.',
    'En el chat hay que recargar la página para ver los mensajes nuevos. Usaría WebSockets.',
  ),
  shots: [
    shot(
      'iit-clubs-1',
      1264,
      575,
      t(
        'The home page',
        'La page d’accueil',
        'La pagina iniziale',
        'Die Startseite',
        'La página de inicio',
      ),
    ),
    shot(
      'iit-clubs-2',
      1264,
      575,
      t(
        'A club’s private chat',
        'La discussion privée d’un club',
        'La chat privata di un club',
        'Der private Chat eines Clubs',
        'El chat privado de un club',
      ),
    ),
    shot(
      'iit-clubs-3',
      1264,
      575,
      t(
        'Clubs and events waiting for approval',
        'Les clubs et événements en attente de validation',
        'Club ed eventi in attesa di approvazione',
        'Clubs und Veranstaltungen, die auf Freigabe warten',
        'Clubes y eventos a la espera de aprobación',
      ),
    ),
  ],
};
