import { Text } from '../core/language';
import { Project } from './types';

const GITHUB = 'https://github.com/RadhwenT';
const t = (en: string, fr: string): Text => ({ en, fr });
const shot = (name: string, width: number, height: number, en: string, fr: string) => ({
  src: `shots/${name}.webp`,
  width,
  height,
  caption: t(en, fr),
});

/** L'ordre de cette liste est celui de la page d'accueil. */
export const PROJECTS: Project[] = [
  {
    slug: 'medtwin',
    name: 'MedTwin AI',
    hue: 'orchid',
    figure: 'twin',
    pitch: t(
      'A digital twin that compares each patient with himself, not with thresholds set for everyone, and warns the doctor when several measurements drift.',
      'Un jumeau numérique qui compare chaque patient à lui-même, et non à des seuils valables pour tout le monde, puis prévient le médecin quand plusieurs mesures dérivent.',
    ),
    detail: t(
      'Second prize at the STUDENT-INNOV-2 hackathon, built in 24 hours as a team of two. FastAPI, scikit-learn, React with a 3D twin, and an Android app.',
      'Deuxième prix au hackathon STUDENT-INNOV-2, réalisé en 24 heures, en binôme. FastAPI, scikit-learn, React avec un jumeau 3D, et une application Android.',
    ),
    context: t(
      'STUDENT-INNOV-2 hackathon, ICICE 2026, Hammamet, December 2026. Second prize',
      'Hackathon STUDENT-INNOV-2, ICICE 2026, Hammamet, décembre 2026. Deuxième prix',
    ),
    team: t('Two students', 'Deux étudiants'),
    stack: ['Python', 'FastAPI', 'scikit-learn', 'React', 'Three.js', 'Android', 'Docker'],
    code: `${GITHUB}/medtwin-ai`,
    problem: t(
      'Follow-up often relies on occasional visits and scattered data. A fixed threshold compares a patient with everyone: a resting pulse rising from 62 to 78 in four days stays far below 100, so nothing is flagged, even though it is far above this patient’s usual 58 to 66.',
      'Le suivi médical repose souvent sur des consultations ponctuelles et des données dispersées. Un seuil fixe compare le patient à tout le monde : un pouls au repos qui passe de 62 à 78 en quatre jours reste loin de 100, donc rien n’est signalé, alors qu’il dépasse largement la normale de ce patient, entre 58 et 66.',
    ),
    how: [
      t(
        'The twin learns each patient’s normal from his first seven days: the median and spread of five measurements.',
        'Le jumeau apprend la normale de chaque patient sur ses sept premiers jours : la médiane et la dispersion de cinq mesures.',
      ),
      t(
        'Rules spot a serious drift, then an Isolation Forest model confirms that the combination is unusual. The doctor sees why, and validates or rejects the alert with a message.',
        'Des règles repèrent un écart sérieux, puis un modèle Isolation Forest confirme que la combinaison est inhabituelle. Le médecin voit pourquoi, puis valide ou rejette l’alerte avec un message.',
      ),
      t(
        'On his phone, the patient enters his measurements, answers the twin’s question and gets prevention advice. A training space generates fictional patients for medical students.',
        'Sur son téléphone, le patient saisit ses mesures, répond à la question du jumeau et reçoit des conseils de prévention. Un espace de formation génère des patients fictifs pour les étudiants en médecine.',
      ),
    ],
    choices: [
      {
        title: t('Compare the patient with himself', 'Comparer le patient à lui-même'),
        text: t(
          'Fixed thresholds stay as a safety net: a dangerous value raises an urgent alert at once, without waiting for the model.',
          'Les seuils fixes restent un filet de sécurité : une valeur dangereuse déclenche aussitôt une alerte urgente, sans attendre le modèle.',
        ),
      },
      {
        title: t('The AI flags, the doctor decides', 'L’IA signale, le médecin décide'),
        text: t(
          'No diagnosis is shown. A reassuring answer from the patient never removes an alert: it adds context for the doctor.',
          'Aucun diagnostic n’est affiché. Une réponse rassurante du patient ne supprime jamais une alerte : elle ajoute du contexte pour le médecin.',
        ),
      },
      {
        title: t('Privacy built in', 'La confidentialité dès la conception'),
        text: t(
          'Sign-up by invitation only, consent that can be withdrawn, and a log of every access the patient can read, following Tunisian law on personal data.',
          'Inscription sur invitation seulement, accord retirable à tout moment et journal de chaque accès, lisible par le patient, en suivant la loi tunisienne sur les données personnelles.',
        ),
      },
    ],
    result: t(
      'On 500 stable and 500 drifting simulated patients, MedTwin caught 97.6% of drifts with a median delay of 2 days, against 59.8% in 10 days with fixed thresholds. 6.2% of stable patients got a false alert over 21 days. 33 automated tests run on every push.',
      'Sur 500 patients stables et 500 patients en dérive simulés, MedTwin repère 97,6 % des dérives avec un délai médian de 2 jours, contre 59,8 % en 10 jours avec des seuils fixes. 6,2 % des patients stables reçoivent une fausse alerte en 21 jours. 33 tests automatisés tournent à chaque push.',
    ),
    limits: t(
      'All the data comes from our own simulator, and the thresholds still need to be checked by doctors. Two-factor sign-in, HTTPS and database encryption are planned but not built. It is a prototype, not a medical device.',
      'Toutes les données viennent de notre propre simulateur, et les seuils doivent encore être relus par des médecins. La double authentification, le HTTPS et le chiffrement de la base sont prévus mais pas faits. C’est un prototype, pas un dispositif médical.',
    ),
    shots: [
      shot(
        'medtwin-1',
        1440,
        900,
        'The doctor sees the patient against his own normal, his answer and the points to check',
        'Le médecin voit le patient face à sa propre normale, sa réponse et les points à vérifier',
      ),
      shot(
        'medtwin-2',
        1440,
        900,
        'The 3D twin in full screen: the slider replays the past days',
        'Le jumeau 3D en plein écran : le curseur rejoue les jours passés',
      ),
      shot(
        'medtwin-3',
        780,
        1688,
        'The patient’s phone: his state in one sentence, his answer and the follow-up of the alert',
        'Le téléphone du patient : son état en une phrase, sa réponse et le suivi de l’alerte',
      ),
      shot(
        'medtwin-4',
        1440,
        900,
        'Training space: a generated fictional patient, the days go by',
        'Espace formation : un patient fictif généré, les jours défilent',
      ),
    ],
  },
  {
    slug: 'zero-fuite',
    name: 'Zéro Fuite',
    hue: 'amber',
    figure: 'f1',
    pitch: t(
      'Will this hotel booking be cancelled? A model that answers at booking time, so a hotel can decide how many rooms to overbook.',
      'Cette réservation d’hôtel sera-t-elle annulée ? Un modèle qui répond dès la réservation, pour aider l’hôtel à décider combien de chambres surréserver.',
    ),
    detail: t(
      'Trained on 2015 and 2016 arrivals, tested on 2017, after removing the columns that leak the answer. Team of five, Python and scikit-learn.',
      'Entraîné sur les arrivées de 2015 et 2016, testé sur 2017, après avoir retiré les colonnes qui donnent la réponse. Équipe de cinq, Python et scikit-learn.',
    ),
    context: t('Machine learning course, IIT, 2026', 'Module Machine Learning, IIT, 2026'),
    team: t('Five students', 'Cinq étudiants'),
    stack: ['Python', 'scikit-learn', 'pandas', 'Streamlit'],
    code: `${GITHUB}/zero-fuite-annulations-hotel`,
    demo: 'https://zero-fuite-annulations-hotel.streamlit.app/',
    problem: t(
      'In the data we used, 37% of bookings end up cancelled. A cancellation nobody expected leaves a room empty; a false alarm can force the hotel to move a guest elsewhere. The revenue manager needs an estimate on the day the booking is made, not on the day of arrival.',
      'Dans les données utilisées, 37 % des réservations finissent annulées. Une annulation imprévue laisse une chambre vide ; une fausse alerte peut obliger à reloger un client. Le responsable des revenus a besoin d’une estimation le jour de la réservation, pas le jour de l’arrivée.',
    ),
    how: [
      t(
        'We started from 119,390 real bookings from two Portuguese hotels, a public dataset covering 2015 to 2017.',
        'Nous sommes partis de 119 390 réservations réelles de deux hôtels portugais, un jeu de données public qui couvre 2015 à 2017.',
      ),
      t(
        'A scikit-learn pipeline fills the gaps, scales the numbers and encodes the categories. It is fitted on the training data only.',
        'Un pipeline scikit-learn complète les valeurs manquantes, met les nombres à l’échelle et encode les catégories. Il est ajusté uniquement sur les données d’entraînement.',
      ),
      t(
        'The app asks for the 13 facts an employee knows at booking time, then shows a probability and a risk level.',
        'L’application demande les 13 informations qu’un employé connaît au moment de la réservation, puis affiche une probabilité et un niveau de risque.',
      ),
    ],
    choices: [
      {
        title: t('Remove what leaks the answer', 'Retirer ce qui donne la réponse'),
        text: t(
          'One column, reservation_status, is the target under another name. We removed it, along with everything known only after the booking. The score drops, but it becomes honest.',
          'Une colonne, reservation_status, est la cible sous un autre nom. Nous l’avons retirée, avec tout ce qui n’est connu qu’après la réservation. Le score baisse, mais il devient honnête.',
        ),
      },
      {
        title: t('Split by time, not at random', 'Découper par date, pas au hasard'),
        text: t(
          'The model learns on the past and is tested on the following year, as it would be in real use.',
          'Le modèle apprend sur le passé et il est testé sur l’année suivante, comme dans un usage réel.',
        ),
      },
      {
        title: t('Judge on F1, not accuracy', 'Juger sur le F1, pas sur l’exactitude'),
        text: t(
          'A model that always answers “kept” reaches 61% accuracy and finds no cancellation at all. F1 gives it zero.',
          'Un modèle qui répond toujours « maintenue » atteint 61 % d’exactitude sans trouver une seule annulation. Le F1 lui donne zéro.',
        ),
      },
    ],
    result: t(
      'Logistic regression did best, with an F1 of 0.672, and it is also the easiest to explain to a hotel manager. The version in the app uses fewer inputs and reaches 0.630.',
      'La régression logistique obtient le meilleur F1, 0,672, et c’est aussi la plus simple à expliquer à un hôtelier. La version de l’application utilise moins d’informations et atteint 0,630.',
    ),
    limits: t(
      'It finds only 25% of the cancellations on bookings made less than a week ahead, and it learned from two hotels in one country. The app says so on screen, and says it must not be used to refuse a guest.',
      'Il ne retrouve que 25 % des annulations pour les réservations faites moins d’une semaine avant, et il a appris sur deux hôtels d’un seul pays. L’application le dit à l’écran, et précise qu’elle ne doit pas servir à refuser un client.',
    ),
    shots: [
      shot(
        'zero-fuite-1',
        1200,
        1612,
        'A booking made 180 days ahead: 69% risk of cancellation',
        'Une réservation faite 180 jours à l’avance : 69 % de risque d’annulation',
      ),
    ],
  },
  {
    slug: 'medibook',
    name: 'MediBook',
    hue: 'mint',
    figure: 'services',
    pitch: t(
      'Medical appointments split into four services that each own their data. Book a slot, see the doctor, and the invoice issues itself.',
      'La prise de rendez-vous médicaux répartie entre quatre services, chacun maître de ses données. On réserve, on consulte, et la facture part toute seule.',
    ),
    detail: t(
      '13 containers start with one command, and 85 automated tests check the API. Spring Boot, Spring Cloud and React.',
      '13 conteneurs démarrent en une commande, et 85 tests automatisés vérifient l’API. Spring Boot, Spring Cloud et React.',
    ),
    context: t(
      'Distributed applications course, IIT, 2026',
      'Module Applications réparties, IIT, 2026',
    ),
    team: t('Individual project', 'Projet individuel'),
    stack: [
      'Java 25',
      'Spring Boot 4',
      'Spring Cloud',
      'React',
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'Docker',
    ],
    code: `${GITHUB}/medibook`,
    problem: t(
      'Booking an appointment touches patients, schedules, visits and payments. In a single program, a fault in billing can stop bookings. The goal was to separate these areas while keeping one consistent journey for the patient.',
      'Un rendez-vous touche aux patients, aux agendas, aux visites et aux paiements. Dans un seul programme, une panne de la facturation peut bloquer les réservations. Le but était de séparer ces domaines tout en gardant un parcours cohérent pour le patient.',
    ),
    how: [
      t(
        'Every request enters through an API gateway, which finds the right service by name in a Eureka directory.',
        'Chaque requête entre par une API Gateway, qui trouve le bon service par son nom dans un annuaire Eureka.',
      ),
      t(
        'When a patient books, the visit service checks the patient and reserves the slot by calling the other services.',
        'Quand un patient réserve, le service des visites vérifie le patient et réserve le créneau en appelant les autres services.',
      ),
      t(
        'When the visit ends, the invoice is issued at the rate of the doctor’s speciality.',
        'À la fin de la consultation, la facture est émise au tarif de la spécialité du médecin.',
      ),
    ],
    choices: [
      {
        title: t('One database per service', 'Une base par service'),
        text: t(
          'No service reads another’s tables. Each one uses its own engine: MySQL, PostgreSQL or MongoDB.',
          'Aucun service ne lit les tables d’un autre. Chacun a son propre moteur : MySQL, PostgreSQL ou MongoDB.',
        ),
      },
      {
        title: t('Rules enforced by the services', 'Des règles appliquées par les services'),
        text: t(
          'Slots never overlap for a doctor, cancelling stops 24 hours before, and a visit has exactly one invoice. The interface cannot bypass any of them.',
          'Pas de créneaux qui se chevauchent pour un médecin, plus d’annulation à moins de 24 heures, une seule facture par visite. L’interface ne peut contourner aucune règle.',
        ),
      },
      {
        title: t('Settings kept apart', 'Une configuration à part'),
        text: t(
          'All settings live in a separate Git repository, read at startup by a configuration server.',
          'Tous les réglages sont dans un dépôt Git séparé, lu au démarrage par un serveur de configuration.',
        ),
      },
    ],
    result: t(
      'The whole platform, interface included, starts with one Docker Compose command. 85 Postman tests replay the rules, and a demo data set fills it in seconds.',
      'Toute la plateforme, interface comprise, démarre avec une commande Docker Compose. 85 tests Postman rejouent les règles, et un jeu de démonstration la remplit en quelques secondes.',
    ),
    limits: t(
      'There is no sign-in yet, and the services call each other directly. I would add authentication at the gateway, then a message queue so that billing can fail without delaying the end of a visit.',
      'Il n’y a pas encore de connexion, et les services s’appellent directement. J’ajouterais une authentification à la Gateway, puis une file de messages pour qu’une panne de la facturation ne retarde pas la fin d’une visite.',
    ),
    shots: [
      shot(
        'medibook-1',
        1600,
        1000,
        'Booking: patient, doctor, then a free slot',
        'Réserver : le patient, le médecin, puis un créneau libre',
      ),
      shot(
        'medibook-2',
        1600,
        1000,
        'Planned visits, to close or cancel',
        'Les rendez-vous prévus, à terminer ou à annuler',
      ),
      shot(
        'medibook-3',
        1600,
        1000,
        'Doctors and their next free slot',
        'Les médecins et leur prochain créneau libre',
      ),
    ],
  },
  {
    slug: 'data-transformer',
    name: 'Data Transformer',
    hue: 'blue',
    figure: 'rules',
    pitch: t(
      'JSON or XML goes in, passes through a chain of rules you choose, and comes out clean. Every run is kept, with its input and its result.',
      'Un fichier JSON ou XML entre, passe par une chaîne de règles au choix, et ressort propre. Chaque exécution est gardée, avec son entrée et son résultat.',
    ),
    detail: t(
      'Built from scratch in a pair during a summer internship. 152 automated tests run on every push. Spring Boot, Angular and PostgreSQL.',
      'Développé de zéro, en binôme, pendant un stage d’été. 152 tests automatisés tournent à chaque push. Spring Boot, Angular et PostgreSQL.',
    ),
    context: t('Summer internship, August 2026', 'Stage d’été, août 2026'),
    team: t('Two interns', 'Deux stagiaires'),
    stack: [
      'Java 25',
      'Spring Boot 4',
      'Angular 22',
      'TypeScript',
      'PostgreSQL',
      'Docker',
      'GitHub Actions',
    ],
    code: `${GITHUB}/Data-Transformer`,
    problem: t(
      'Two systems rarely name or format the same data the same way. Fixing files by hand is slow, and nobody can say afterwards what was changed.',
      'Deux systèmes nomment ou formatent rarement les mêmes données de la même façon. Corriger les fichiers à la main est lent, et personne ne peut dire ensuite ce qui a été modifié.',
    ),
    how: [
      t(
        'The user builds a process: an ordered chain of rules that rename, join, uppercase or reformat fields.',
        'L’utilisateur compose un traitement : une chaîne ordonnée de règles qui renomment, réunissent, mettent en majuscules ou reformatent des champs.',
      ),
      t(
        'The engine applies the rules in order to a JSON or XML file.',
        'Le moteur applique les règles dans l’ordre à un fichier JSON ou XML.',
      ),
      t(
        'Each run stores the input, the result and the rules applied, ready to download.',
        'Chaque exécution conserve l’entrée, le résultat et les règles appliquées, prêts à télécharger.',
      ),
    ],
    choices: [
      {
        title: t('Keep everything about a run', 'Tout garder d’une exécution'),
        text: t(
          'A failed run stays in the history too, so an error can be understood later.',
          'Une exécution en erreur reste aussi dans l’historique, pour comprendre le problème plus tard.',
        ),
      },
      {
        title: t('Test on a real database', 'Tester sur une vraie base'),
        text: t(
          'Integration tests start a disposable PostgreSQL in Docker instead of simulating it.',
          'Les tests d’intégration démarrent un PostgreSQL jetable dans Docker au lieu de le simuler.',
        ),
      },
      {
        title: t('Each user sees only their work', 'Chacun ne voit que son travail'),
        text: t(
          'Access is checked on the server. Administrators manage accounts and see overall figures, not personal processes.',
          'L’accès est vérifié côté serveur. Les administrateurs gèrent les comptes et voient les chiffres globaux, pas les traitements personnels.',
        ),
      },
    ],
    result: t(
      'The project was approved by our supervisor at the end of the month. 116 back-end tests and 36 front-end tests run on every push.',
      'Le projet a été validé par notre encadrant à la fin du mois. 116 tests back-end et 36 tests front-end tournent à chaque push.',
    ),
    limits: t(
      'The engine knows four kinds of rule, and the small trend charts on the dashboards still show sample values. I would compute them from the history, then add conditions so that a rule applies only to some records.',
      'Le moteur connaît quatre types de règles, et les petites courbes des tableaux de bord affichent encore des valeurs d’exemple. Je les calculerais à partir de l’historique, puis j’ajouterais des conditions pour qu’une règle ne vise que certaines données.',
    ),
    shots: [
      shot(
        'data-transformer-1',
        1264,
        575,
        'One run: rules, input and output',
        'Une exécution : règles, entrée et sortie',
      ),
      shot(
        'data-transformer-2',
        1264,
        575,
        'The rule chain of a process',
        'La chaîne de règles d’un traitement',
      ),
      shot(
        'data-transformer-3',
        1264,
        575,
        'A user’s dashboard',
        'Le tableau de bord d’un utilisateur',
      ),
    ],
  },
  {
    slug: 'edumanager',
    name: 'EduManager',
    hue: 'rose',
    figure: 'roles',
    pitch: t(
      'A desktop application that runs a whole primary school, with one workspace per role.',
      'Une application de bureau qui gère toute une école primaire, avec un espace par rôle.',
    ),
    detail: t('Graded 20/20. Java, JavaFX and Oracle.', 'Noté 20/20. Java, JavaFX et Oracle.'),
    context: t('Second-year integrated project, IIT', 'Projet fédéré de 2e année, IIT'),
    team: t('School project', 'Projet d’études'),
    stack: ['Java 21', 'JavaFX', 'Oracle', 'JDBC', 'Maven', 'JUnit 5', 'Docker'],
    code: `${GITHUB}/EduManager`,
    problem: t(
      'In a private primary school, enrolments, classes, grades and payments depend on one another, but different people handle them. Each one needs their own view of the same data.',
      'Dans une école primaire privée, les inscriptions, les classes, les notes et les paiements dépendent les uns des autres, mais des personnes différentes s’en occupent. Chacune a besoin de sa vue sur les mêmes données.',
    ),
    how: [
      t(
        'The principal opens the school year and follows enrolment and revenue.',
        'Le directeur ouvre l’année scolaire et suit les effectifs et les recettes.',
      ),
      t(
        'The administrator enrols pupils, fills classes of 20 at most and assigns teachers. Conflicts are detected.',
        'L’administrateur inscrit les élèves, remplit des classes de 20 au maximum et affecte les enseignants. Les conflits sont détectés.',
      ),
      t(
        'Teachers enter grades by term, and finance records payments and what is left to pay.',
        'Les enseignants saisissent les notes par trimestre, et le financier enregistre les paiements et le reste à payer.',
      ),
    ],
    choices: [
      {
        title: t('Separate the layers', 'Séparer les couches'),
        text: t(
          'Screens, data access and models live apart, so a change in one does not spread to the others.',
          'Les écrans, l’accès aux données et les modèles sont séparés, pour qu’un changement ne se propage pas.',
        ),
      },
      {
        title: t('Protect accounts', 'Protéger les comptes'),
        text: t(
          'Passwords are hashed with a salt, queries are parameterised, and the database credentials stay out of the code.',
          'Les mots de passe sont hachés avec un sel, les requêtes sont paramétrées, et les identifiants de la base restent hors du code.',
        ),
      },
      {
        title: t('Create the database by itself', 'Créer la base toute seule'),
        text: t(
          'On first launch, the application builds its own tables. Nothing to install by hand.',
          'Au premier lancement, l’application crée ses propres tables. Rien à installer à la main.',
        ),
      },
    ],
    result: t(
      'The project was graded 20/20. I went back to it afterwards to add 32 tests that run against a real Oracle database on every push.',
      'Le projet a été noté 20/20. J’y suis revenu ensuite pour ajouter 32 tests qui tournent sur une vraie base Oracle à chaque push.',
    ),
    limits: t(
      'It is a desktop application, so it must be installed on each computer. A web version would let parents follow grades and payments.',
      'C’est une application de bureau : il faut l’installer sur chaque poste. Une version web permettrait aux parents de suivre les notes et les paiements.',
    ),
    shots: [
      shot(
        'edumanager-1',
        1600,
        975,
        'The principal’s dashboard',
        'Le tableau de bord du directeur',
      ),
      shot(
        'edumanager-2',
        1600,
        974,
        'Pupil records, for the administrator',
        'Les fiches élèves, pour l’administrateur',
      ),
      shot(
        'edumanager-3',
        1600,
        977,
        'Entering grades, for a teacher',
        'La saisie des notes, pour un enseignant',
      ),
    ],
  },
  {
    slug: 'vulntrack',
    name: 'VulnTrack',
    hue: 'lilac',
    figure: 'deadlines',
    pitch: t(
      'Tracks the known security flaws (CVE) on each machine a company owns, until they are fixed.',
      'Suit les failles de sécurité connues (CVE) sur chaque machine d’une entreprise, jusqu’à leur correction.',
    ),
    detail: t(
      'Two Spring Boot microservices, eight containers.',
      'Deux microservices Spring Boot, huit conteneurs.',
    ),
    context: t(
      'Distributed applications course, IIT, 2026',
      'Module Applications réparties, IIT, 2026',
    ),
    team: t('Individual project', 'Projet individuel'),
    stack: ['Java 25', 'Spring Boot 4', 'Spring Cloud', 'MySQL', 'MongoDB', 'Docker', 'Swagger'],
    code: `${GITHUB}/vulntrack`,
    problem: t(
      'A company may have servers, workstations and network devices, each with its own known flaws. Without one list and clear deadlines, the dangerous ones wait alongside the harmless ones.',
      'Une entreprise peut avoir des serveurs, des postes et des équipements réseau, chacun avec ses failles connues. Sans liste commune ni délais clairs, les plus dangereuses attendent avec les autres.',
    ),
    how: [
      t(
        'One service holds the machines in MySQL, the other the flaws in MongoDB.',
        'Un service gère les machines dans MySQL, l’autre les failles dans MongoDB.',
      ),
      t(
        'A new flaw gets its severity from its CVSS score, then a deadline.',
        'Une nouvelle faille reçoit une gravité selon son score CVSS, puis une date limite.',
      ),
      t(
        'A report sums up the risk of a machine: open flaws, late ones and the highest score.',
        'Un rapport résume le risque d’une machine : failles ouvertes, en retard, et score le plus élevé.',
      ),
    ],
    choices: [
      {
        title: t('Deadlines that follow the risk', 'Des délais qui suivent le risque'),
        text: t(
          'From 180 days for a low severity down to 7 for a critical one, and half as long in production.',
          'De 180 jours pour une gravité faible à 7 pour une gravité critique, et deux fois moins en production.',
        ),
      },
      {
        title: t('No skipped steps', 'Aucune étape sautée'),
        text: t(
          'A flaw goes from open to in progress to fixed. Any other change is refused.',
          'Une faille passe d’ouverte à en cours, puis à corrigée. Tout autre changement est refusé.',
        ),
      },
      {
        title: t('Safe deletion', 'Une suppression sûre'),
        text: t(
          'A machine cannot be deleted while it still has an open flaw.',
          'Une machine ne peut pas être supprimée tant qu’une de ses failles est ouverte.',
        ),
      },
    ],
    result: t(
      'Eight containers start together and load 20 real published vulnerabilities as sample data. Both APIs are documented with Swagger.',
      'Huit conteneurs démarrent ensemble et chargent 20 vulnérabilités réelles et publiées comme exemples. Les deux API sont documentées avec Swagger.',
    ),
    limits: t(
      'It has no screens: everything goes through the API. Flaws are also entered by hand, and I would import them from a public CVE database.',
      'Il n’a pas d’écrans : tout passe par l’API. Les failles sont aussi saisies à la main, et je les importerais depuis une base publique de CVE.',
    ),
    shots: [],
  },
  {
    slug: 'skillup',
    name: 'SkillUp',
    hue: 'sky',
    figure: 'levels',
    pitch: t(
      'A study planner with a book catalogue and an AI assistant that explains at three levels.',
      'Un planning de révisions avec un catalogue de livres et un assistant IA qui explique à trois niveaux.',
    ),
    detail: t(
      'Six pages that work on any screen, with no account to create. Team of two, React and the Gemini API.',
      'Six pages pour tous les écrans, sans compte à créer. En binôme, React et l’API Gemini.',
    ),
    context: t('Web frameworks course, IIT, 2026', 'Module Frameworks Web, IIT, 2026'),
    team: t('Two students', 'Deux étudiants'),
    stack: ['React 19', 'Vite', 'React Router', 'Gemini API', 'Open Library API'],
    code: `${GITHUB}/skillup`,
    problem: t(
      'Revising means switching between a search engine, a to-do list and a chatbot. SkillUp puts the three in one place.',
      'Réviser oblige à passer d’un moteur de recherche à une liste de tâches, puis à un chatbot. SkillUp réunit les trois.',
    ),
    how: [
      t(
        'Books come from the public Open Library catalogue, with search, filters and favourites.',
        'Les livres viennent du catalogue public Open Library, avec recherche, filtres et favoris.',
      ),
      t(
        'Study tasks have due dates and an overall progress bar.',
        'Les tâches de révision ont une échéance et une barre de progression globale.',
      ),
      t(
        'The assistant answers for a beginner, intermediate or advanced level, and an answer becomes a task in one click.',
        'L’assistant répond à un niveau débutant, intermédiaire ou avancé, et une réponse devient une tâche en un clic.',
      ),
    ],
    choices: [
      {
        title: t('No account', 'Pas de compte'),
        text: t(
          'Everything is saved in the browser, so the app works as soon as it opens.',
          'Tout est enregistré dans le navigateur : l’application fonctionne dès l’ouverture.',
        ),
      },
      {
        title: t('Plan for failure', 'Prévoir l’échec'),
        text: t(
          'Loading, empty and error states are designed for each call to an outside service.',
          'Les états de chargement, vides et d’erreur sont prévus pour chaque appel à un service externe.',
        ),
      },
    ],
    result: t(
      'Six pages that work on a phone, a tablet and a computer, in light and dark mode.',
      'Six pages qui fonctionnent sur téléphone, tablette et ordinateur, en mode clair et sombre.',
    ),
    limits: t(
      'The AI key sits in the browser, which is fine for a course but not for a public site. I would move those calls to a small server.',
      'La clé de l’IA est dans le navigateur, ce qui convient à un cours mais pas à un site public. Je déplacerais ces appels vers un petit serveur.',
    ),
    shots: [
      shot(
        'skillup-1',
        1600,
        1000,
        'Home page, with progress and due dates',
        'L’accueil, avec la progression et les échéances',
      ),
      shot('skillup-2', 1600, 1000, 'Study tasks', 'Les tâches de révision'),
      shot(
        'skillup-3',
        1600,
        1000,
        'The same home page in dark mode',
        'Le même accueil en mode sombre',
      ),
    ],
  },
  {
    slug: 'techshop',
    name: 'TechShop',
    hue: 'peach',
    figure: 'invoice',
    pitch: t(
      'A computer store: online shop, back office and invoices that follow Tunisian tax rules.',
      'Un magasin d’informatique : boutique en ligne, back-office et factures conformes aux règles fiscales tunisiennes.',
    ),
    detail: t(
      '74 automated tests, part of them on a real SQL Server. C# and ASP.NET Core.',
      '74 tests automatisés, dont une partie sur un vrai SQL Server. C# et ASP.NET Core.',
    ),
    context: t('Second-year project, IIT', 'Projet de 2e année, IIT'),
    team: t('School project', 'Projet d’études'),
    stack: [
      'C#',
      'ASP.NET Core MVC',
      'Entity Framework Core',
      'ADO.NET',
      'SQL Server',
      'xUnit',
      'Docker',
    ],
    code: `${GITHUB}/TechShop`,
    problem: t(
      'A store sells at the counter and online from the same stock. Prices, stock and invoices must stay right on both sides.',
      'Un magasin vend au comptoir et en ligne à partir du même stock. Les prix, le stock et les factures doivent rester justes des deux côtés.',
    ),
    how: [
      t(
        'Customers browse, fill a cart limited to the available stock, order and follow the delivery.',
        'Les clients parcourent le catalogue, remplissent un panier limité au stock, commandent et suivent la livraison.',
      ),
      t(
        'The administrator approves orders, assigns a courier, sells in store and manages products.',
        'L’administrateur valide les commandes, affecte un livreur, vend en magasin et gère les produits.',
      ),
      t(
        'Invoices work back from the tax-inclusive price, with 19% VAT and stamp duty, to the thousandth of a dinar.',
        'Les factures partent du prix TTC, avec la TVA à 19 % et le timbre fiscal, au millime près.',
      ),
    ],
    choices: [
      {
        title: t('Freeze the price at the sale', 'Figer le prix à la vente'),
        text: t(
          'A later price change never alters a past sale or its invoice.',
          'Un changement de prix ne modifie jamais une vente passée ni sa facture.',
        ),
      },
      {
        title: t('Two ways to reach the data', 'Deux accès aux données'),
        text: t(
          'Entity Framework for sales and invoices, plain ADO.NET for brands and categories. I used both on purpose, to learn both.',
          'Entity Framework pour les ventes et les factures, ADO.NET pour les marques et les catégories. J’ai utilisé les deux exprès, pour apprendre les deux.',
        ),
      },
    ],
    result: t(
      '74 tests run on every push, part of them against a real SQL Server.',
      '74 tests tournent à chaque push, dont une partie sur un vrai SQL Server.',
    ),
    limits: t(
      'There is no online payment. That would be the next step.',
      'Il n’y a pas de paiement en ligne. Ce serait la prochaine étape.',
    ),
    shots: [
      shot('techshop-1', 1264, 575, 'The online shop', 'La boutique en ligne'),
      shot(
        'techshop-2',
        1264,
        575,
        'The administrator’s dashboard',
        'Le tableau de bord de l’administrateur',
      ),
      shot(
        'techshop-3',
        1264,
        575,
        'An invoice with VAT and stamp duty',
        'Une facture avec TVA et timbre fiscal',
      ),
    ],
  },
  {
    slug: 'iit-clubs',
    name: 'IIT Clubs',
    hue: 'olive',
    figure: 'approval',
    pitch: t(
      'Student clubs, events, memberships and chat, with every publication approved first.',
      'Les clubs étudiants, leurs événements, adhésions et discussions, avec une validation avant chaque publication.',
    ),
    detail: t(
      '19 cases checked on every push, from sign-in to moderation. PHP and MySQL.',
      '19 cas vérifiés à chaque push, de la connexion à la modération. PHP et MySQL.',
    ),
    context: t('Second-year supervised project, IIT', 'Projet tutoré de 2e année, IIT'),
    team: t('Individual project', 'Projet individuel'),
    stack: ['PHP 8', 'MySQL', 'PDO', 'Bootstrap 5', 'Docker', 'GitHub Actions'],
    code: `${GITHUB}/iit-clubs`,
    problem: t(
      'Club life at a university is scattered over message groups. A new student does not know which clubs exist or how to join one.',
      'La vie des clubs d’une université est éparpillée entre des groupes de messages. Un nouvel étudiant ne sait pas quels clubs existent ni comment les rejoindre.',
    ),
    how: [
      t(
        'Visitors browse clubs and upcoming events.',
        'Les visiteurs parcourent les clubs et les événements à venir.',
      ),
      t(
        'Students ask to join, sign up for events and chat within their clubs.',
        'Les étudiants demandent à adhérer, s’inscrivent aux événements et discutent dans leurs clubs.',
      ),
      t(
        'Club leaders accept members, and an administrator approves each club and event before it appears.',
        'Les responsables acceptent les membres, et un administrateur valide chaque club et chaque événement avant sa publication.',
      ),
    ],
    choices: [
      {
        title: t('Check rights on every page', 'Vérifier les droits sur chaque page'),
        text: t(
          'Access is controlled on the server, and forms are protected against forged requests.',
          'L’accès est contrôlé côté serveur, et les formulaires sont protégés contre les requêtes falsifiées.',
        ),
      },
      {
        title: t('Never trust an upload', 'Ne jamais faire confiance à un fichier'),
        text: t(
          'The real type of each image is checked, its name is replaced, and nothing can run in the upload folder.',
          'Le type réel de chaque image est vérifié, son nom est remplacé, et rien ne peut s’exécuter dans le dossier d’envoi.',
        ),
      },
    ],
    result: t(
      'A script drives the site like a browser and checks 19 cases on every push, from sign-in to moderation.',
      'Un script pilote le site comme un navigateur et vérifie 19 cas à chaque push, de la connexion à la modération.',
    ),
    limits: t(
      'The chat needs a refresh to show new messages. I would use WebSockets.',
      'Il faut actualiser la page pour voir les nouveaux messages. J’utiliserais des WebSockets.',
    ),
    shots: [
      shot('iit-clubs-1', 1264, 575, 'The home page', 'La page d’accueil'),
      shot('iit-clubs-2', 1264, 575, 'A club’s private chat', 'La discussion privée d’un club'),
      shot(
        'iit-clubs-3',
        1264,
        575,
        'Clubs and events waiting for approval',
        'Les clubs et événements en attente de validation',
      ),
    ],
  },
];

export const bySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
