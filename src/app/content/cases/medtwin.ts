import { same, t } from '../text';
import { CaseStudy } from '../types';
import { shot } from './shot';

export const medtwin: CaseStudy = {
  context: t(
    'STUDENT-INNOV-2 hackathon, ICICE 2026, Hammamet, December 2026. Second prize',
    'Hackathon STUDENT-INNOV-2, ICICE 2026, Hammamet, décembre 2026. Deuxième prix',
    'Hackathon STUDENT-INNOV-2, ICICE 2026, Hammamet, dicembre 2026. Secondo premio',
    'Hackathon STUDENT-INNOV-2, ICICE 2026, Hammamet, Dezember 2026. Zweiter Preis',
    'Hackathon STUDENT-INNOV-2, ICICE 2026, Hammamet, diciembre de 2026. Segundo premio',
  ),
  team: t('Two students', 'Deux étudiants', 'Due studenti', 'Zwei Studierende', 'Dos estudiantes'),
  stack: ['Python', 'FastAPI', 'scikit-learn', 'React', 'Three.js', 'Android', 'Docker'],
  numbers: [
    {
      value: t('97.6%', '97,6 %', '97,6%', '97,6 %', '97,6 %'),
      label: t(
        'of drifts caught, on simulated patients',
        'des dérives repérées, sur patients simulés',
        'delle derive individuate, su pazienti simulati',
        'der Abweichungen erkannt, bei simulierten Patienten',
        'de las desviaciones detectadas, en pacientes simulados',
      ),
    },
    {
      value: t('2 days', '2 jours', '2 giorni', '2 Tage', '2 días'),
      label: t(
        'median delay, against 10 with fixed thresholds',
        'de délai médian, contre 10 avec des seuils fixes',
        'di ritardo mediano, contro 10 con soglie fisse',
        'mediane Verzögerung, statt 10 mit festen Grenzwerten',
        'de retraso mediano, frente a 10 con umbrales fijos',
      ),
    },
    {
      value: same('33'),
      label: t(
        'automated tests',
        'tests automatisés',
        'test automatici',
        'automatisierte Tests',
        'pruebas automatizadas',
      ),
    },
  ],
  problem: t(
    'Follow-up often relies on occasional visits and scattered data. A fixed threshold compares a patient with everyone: a resting pulse rising from 62 to 78 in four days stays far below 100, so nothing is flagged, even though it is far above this patient’s usual 58 to 66.',
    'Le suivi médical repose souvent sur des consultations ponctuelles et des données dispersées. Un seuil fixe compare le patient à tout le monde : un pouls au repos qui passe de 62 à 78 en quatre jours reste loin de 100, donc rien n’est signalé, alors qu’il dépasse largement la normale de ce patient, entre 58 et 66.',
    'Il monitoraggio medico si basa spesso su visite occasionali e dati sparsi. Una soglia fissa confronta il paziente con tutti: un battito a riposo che passa da 62 a 78 in quattro giorni resta ben sotto 100, quindi nulla viene segnalato, anche se supera di molto il valore abituale di quel paziente, tra 58 e 66.',
    'Die medizinische Betreuung stützt sich oft auf gelegentliche Termine und verstreute Daten. Ein fester Grenzwert vergleicht einen Patienten mit allen anderen: Steigt der Ruhepuls in vier Tagen von 62 auf 78, bleibt er weit unter 100, also wird nichts gemeldet, obwohl er deutlich über dem üblichen Wert dieses Patienten von 58 bis 66 liegt.',
    'El seguimiento médico se basa a menudo en consultas puntuales y datos dispersos. Un umbral fijo compara al paciente con todo el mundo: un pulso en reposo que sube de 62 a 78 en cuatro días sigue muy por debajo de 100, así que no se señala nada, aunque esté muy por encima de lo habitual en ese paciente, entre 58 y 66.',
  ),
  how: [
    t(
      'The twin learns each patient’s normal from their first seven days: the median and spread of five measurements.',
      'Le jumeau apprend la normale de chaque patient sur ses sept premiers jours : la médiane et la dispersion de cinq mesures.',
      'Il gemello impara la normalità di ogni paziente dai suoi primi sette giorni: la mediana e la dispersione di cinque misure.',
      'Der Zwilling lernt den Normalzustand jedes Patienten aus dessen ersten sieben Tagen: Median und Streuung von fünf Messwerten.',
      'El gemelo aprende la normalidad de cada paciente con sus siete primeros días: la mediana y la dispersión de cinco mediciones.',
    ),
    t(
      'Rules spot a serious drift, then an Isolation Forest model confirms that the combination is unusual. The doctor sees why, and validates or rejects the alert with a message.',
      'Des règles repèrent un écart sérieux, puis un modèle Isolation Forest confirme que la combinaison est inhabituelle. Le médecin voit pourquoi, puis valide ou rejette l’alerte avec un message.',
      'Alcune regole individuano una deriva seria, poi un modello Isolation Forest conferma che la combinazione è insolita. Il medico vede il perché, poi convalida o respinge l’allarme con un messaggio.',
      'Regeln erkennen eine ernste Abweichung, dann bestätigt ein Isolation-Forest-Modell, dass die Kombination ungewöhnlich ist. Der Arzt sieht den Grund und bestätigt oder verwirft die Warnung mit einer Nachricht.',
      'Unas reglas detectan una desviación seria y un modelo Isolation Forest confirma que la combinación es inusual. El médico ve por qué, y valida o rechaza la alerta con un mensaje.',
    ),
    t(
      'On their phone, patients enter their measurements, answer the twin’s question and get prevention advice. A training space generates fictional patients for medical students.',
      'Sur son téléphone, le patient saisit ses mesures, répond à la question du jumeau et reçoit des conseils de prévention. Un espace de formation génère des patients fictifs pour les étudiants en médecine.',
      'Sul telefono, il paziente inserisce le sue misure, risponde alla domanda del gemello e riceve consigli di prevenzione. Uno spazio di formazione genera pazienti fittizi per gli studenti di medicina.',
      'Auf dem Smartphone gibt der Patient seine Messwerte ein, beantwortet die Frage des Zwillings und erhält Präventionstipps. Ein Ausbildungsbereich erzeugt fiktive Patienten für Medizinstudierende.',
      'En su teléfono, el paciente introduce sus mediciones, responde a la pregunta del gemelo y recibe consejos de prevención. Un espacio de formación genera pacientes ficticios para los estudiantes de medicina.',
    ),
  ],
  choices: [
    {
      title: t(
        'Compare patients with themselves',
        'Comparer le patient à lui-même',
        'Confrontare il paziente con se stesso',
        'Den Patienten mit sich selbst vergleichen',
        'Comparar al paciente consigo mismo',
      ),
      text: t(
        'Fixed thresholds stay as a safety net: a dangerous value raises an urgent alert at once, without waiting for the model.',
        'Les seuils fixes restent un filet de sécurité : une valeur dangereuse déclenche aussitôt une alerte urgente, sans attendre le modèle.',
        'Le soglie fisse restano una rete di sicurezza: un valore pericoloso fa scattare subito un allarme urgente, senza aspettare il modello.',
        'Feste Grenzwerte bleiben als Sicherheitsnetz: Ein gefährlicher Wert löst sofort eine dringende Warnung aus, ohne auf das Modell zu warten.',
        'Los umbrales fijos siguen siendo una red de seguridad: un valor peligroso activa de inmediato una alerta urgente, sin esperar al modelo.',
      ),
    },
    {
      title: t(
        'The AI flags, the doctor decides',
        'L’IA signale, le médecin décide',
        'L’IA segnala, il medico decide',
        'Die KI meldet, der Arzt entscheidet',
        'La IA avisa, el médico decide',
      ),
      text: t(
        'No diagnosis is shown. A reassuring answer from the patient never removes an alert: it adds context for the doctor.',
        'Aucun diagnostic n’est affiché. Une réponse rassurante du patient ne supprime jamais une alerte : elle ajoute du contexte pour le médecin.',
        'Non viene mostrata alcuna diagnosi. Una risposta rassicurante del paziente non cancella mai un allarme: aggiunge contesto per il medico.',
        'Es wird keine Diagnose angezeigt. Eine beruhigende Antwort des Patienten hebt eine Warnung nie auf: Sie liefert dem Arzt zusätzlichen Kontext.',
        'No se muestra ningún diagnóstico. Una respuesta tranquilizadora del paciente nunca elimina una alerta: añade contexto para el médico.',
      ),
    },
    {
      title: t(
        'Privacy built in',
        'La confidentialité dès la conception',
        'Privacy fin dalla progettazione',
        'Datenschutz von Anfang an',
        'Privacidad desde el diseño',
      ),
      text: t(
        'Sign-up by invitation only, consent that can be withdrawn, and a log of every access the patient can read, following Tunisian law on personal data.',
        'Inscription sur invitation seulement, accord retirable à tout moment et journal de chaque accès, lisible par le patient, en suivant la loi tunisienne sur les données personnelles.',
        'Iscrizione solo su invito, consenso revocabile in ogni momento e un registro di ogni accesso che il paziente può leggere, secondo la legge tunisina sui dati personali.',
        'Registrierung nur auf Einladung, jederzeit widerrufbare Einwilligung und ein Protokoll aller Zugriffe, das der Patient einsehen kann, nach tunesischem Datenschutzrecht.',
        'Registro solo por invitación, consentimiento revocable en todo momento y un historial de cada acceso que el paciente puede leer, conforme a la ley tunecina de datos personales.',
      ),
    },
  ],
  result: t(
    'On 500 stable and 500 drifting simulated patients, MedTwin caught 97.6% of drifts with a median delay of 2 days, against 59.8% in 10 days with fixed thresholds. 6.2% of stable patients got a false alert over 21 days. 33 automated tests run on every push.',
    'Sur 500 patients stables et 500 patients en dérive simulés, MedTwin repère 97,6 % des dérives avec un délai médian de 2 jours, contre 59,8 % en 10 jours avec des seuils fixes. 6,2 % des patients stables reçoivent une fausse alerte en 21 jours. 33 tests automatisés tournent à chaque push.',
    'Su 500 pazienti stabili e 500 in deriva, tutti simulati, MedTwin individua il 97,6% delle derive con un ritardo mediano di 2 giorni, contro il 59,8% in 10 giorni con soglie fisse. Il 6,2% dei pazienti stabili riceve un falso allarme in 21 giorni. 33 test automatici girano a ogni push.',
    'Bei 500 stabilen und 500 abweichenden simulierten Patienten erkennt MedTwin 97,6 % der Abweichungen mit einer medianen Verzögerung von 2 Tagen, gegenüber 59,8 % in 10 Tagen mit festen Grenzwerten. 6,2 % der stabilen Patienten erhalten innerhalb von 21 Tagen einen Fehlalarm. 33 automatisierte Tests laufen bei jedem Push.',
    'Con 500 pacientes estables y 500 con desviaciones, todos simulados, MedTwin detecta el 97,6 % de las desviaciones con un retraso mediano de 2 días, frente al 59,8 % en 10 días con umbrales fijos. El 6,2 % de los pacientes estables recibe una falsa alerta en 21 días. 33 pruebas automatizadas se ejecutan en cada push.',
  ),
  limits: t(
    'All the data comes from our own simulator, and the thresholds still need to be checked by doctors. Two-factor sign-in, HTTPS and database encryption are planned but not built. It is a prototype, not a medical device.',
    'Toutes les données viennent de notre propre simulateur, et les seuils doivent encore être relus par des médecins. La double authentification, le HTTPS et le chiffrement de la base sont prévus mais pas faits. C’est un prototype, pas un dispositif médical.',
    'Tutti i dati vengono dal nostro simulatore e le soglie devono ancora essere verificate da medici. Autenticazione a due fattori, HTTPS e cifratura del database sono previsti ma non realizzati. È un prototipo, non un dispositivo medico.',
    'Alle Daten stammen aus unserem eigenen Simulator, und die Grenzwerte müssen noch von Ärzten geprüft werden. Zwei-Faktor-Anmeldung, HTTPS und Datenbankverschlüsselung sind geplant, aber nicht umgesetzt. Es ist ein Prototyp, kein Medizinprodukt.',
    'Todos los datos proceden de nuestro propio simulador y los umbrales aún deben ser revisados por médicos. La autenticación en dos pasos, el HTTPS y el cifrado de la base de datos están previstos, pero no hechos. Es un prototipo, no un producto sanitario.',
  ),
  shots: [
    shot(
      'medtwin-1',
      1440,
      900,
      t(
        'The doctor sees the patient against their own normal, their answer and the points to check',
        'Le médecin voit le patient face à sa propre normale, sa réponse et les points à vérifier',
        'Il medico vede il paziente rispetto alla sua normalità, la sua risposta e i punti da verificare',
        'Der Arzt sieht den Patienten im Vergleich zu dessen Normalzustand, seine Antwort und die zu prüfenden Punkte',
        'El médico ve al paciente frente a su propia normalidad, su respuesta y los puntos por comprobar',
      ),
    ),
    shot(
      'medtwin-2',
      1440,
      900,
      t(
        'The 3D twin in full screen: the slider replays the past days',
        'Le jumeau 3D en plein écran : le curseur rejoue les jours passés',
        'Il gemello 3D a schermo intero: il cursore rivede i giorni passati',
        'Der 3D-Zwilling im Vollbild: Der Schieberegler spielt die vergangenen Tage ab',
        'El gemelo 3D a pantalla completa: el control deslizante repasa los días anteriores',
      ),
    ),
    shot(
      'medtwin-3',
      780,
      1688,
      t(
        'The patient’s phone: their state in one sentence, their answer and the follow-up of the alert',
        'Le téléphone du patient : son état en une phrase, sa réponse et le suivi de l’alerte',
        'Il telefono del paziente: il suo stato in una frase, la sua risposta e il seguito dell’allarme',
        'Das Smartphone des Patienten: sein Zustand in einem Satz, seine Antwort und der Verlauf der Warnung',
        'El teléfono del paciente: su estado en una frase, su respuesta y el seguimiento de la alerta',
      ),
    ),
    shot(
      'medtwin-4',
      1440,
      900,
      t(
        'Training space: a generated fictional patient, the days go by',
        'Espace formation : un patient fictif généré, les jours défilent',
        'Spazio di formazione: un paziente fittizio generato, i giorni scorrono',
        'Ausbildungsbereich: ein generierter fiktiver Patient, die Tage vergehen',
        'Espacio de formación: un paciente ficticio generado, los días pasan',
      ),
    ),
  ],
};
