import { same, t } from '../text';
import { CaseStudy } from '../types';
import { shot } from './shot';

export const dataTransformer: CaseStudy = {
  context: t(
    'Summer internship, August 2026',
    'Stage d’été, août 2026',
    'Tirocinio estivo, agosto 2026',
    'Sommerpraktikum, August 2026',
    'Prácticas de verano, agosto de 2026',
  ),
  team: t('Two interns', 'Deux stagiaires', 'Due tirocinanti', 'Zwei Praktikanten', 'Dos becarios'),
  stack: [
    'Java 25',
    'Spring Boot 4',
    'Angular 22',
    'TypeScript',
    'PostgreSQL',
    'Docker',
    'GitHub Actions',
  ],
  numbers: [
    {
      value: same('152'),
      label: t(
        'automated tests on every push',
        'tests automatisés à chaque push',
        'test automatici a ogni push',
        'automatisierte Tests bei jedem Push',
        'pruebas automatizadas en cada push',
      ),
    },
    {
      value: same('4'),
      label: t(
        'kinds of rule to chain',
        'types de règles à enchaîner',
        'tipi di regole da concatenare',
        'Arten von Regeln zum Verketten',
        'tipos de reglas para encadenar',
      ),
    },
    {
      value: t('1 month', '1 mois', '1 mese', '1 Monat', '1 mes'),
      label: t(
        'from scratch to approval',
        'de zéro à la validation',
        'da zero all’approvazione',
        'von null bis zur Abnahme',
        'desde cero hasta la aprobación',
      ),
    },
  ],
  problem: t(
    'Two systems rarely name or format the same data the same way. Fixing files by hand is slow, and nobody can say afterwards what was changed.',
    'Deux systèmes nomment ou formatent rarement les mêmes données de la même façon. Corriger les fichiers à la main est lent, et personne ne peut dire ensuite ce qui a été modifié.',
    'Due sistemi chiamano o formattano raramente gli stessi dati allo stesso modo. Correggere i file a mano è lento, e dopo nessuno sa dire che cosa è stato cambiato.',
    'Zwei Systeme benennen oder formatieren dieselben Daten selten gleich. Dateien von Hand zu korrigieren ist langsam, und hinterher kann niemand sagen, was geändert wurde.',
    'Dos sistemas rara vez nombran o formatean los mismos datos de la misma manera. Corregir los archivos a mano es lento, y después nadie puede decir qué se cambió.',
  ),
  how: [
    t(
      'The user builds a process: an ordered chain of rules that rename, join, uppercase or reformat fields.',
      'L’utilisateur compose un traitement : une chaîne ordonnée de règles qui renomment, réunissent, mettent en majuscules ou reformatent des champs.',
      'L’utente compone un trattamento: una catena ordinata di regole che rinominano, uniscono, mettono in maiuscolo o riformattano i campi.',
      'Der Benutzer stellt einen Ablauf zusammen: eine geordnete Kette von Regeln, die Felder umbenennen, verbinden, in Großbuchstaben setzen oder umformatieren.',
      'El usuario compone un proceso: una cadena ordenada de reglas que renombran, unen, ponen en mayúsculas o reformatean campos.',
    ),
    t(
      'The engine applies the rules in order to a JSON or XML file.',
      'Le moteur applique les règles dans l’ordre à un fichier JSON ou XML.',
      'Il motore applica le regole in ordine a un file JSON o XML.',
      'Die Engine wendet die Regeln der Reihe nach auf eine JSON- oder XML-Datei an.',
      'El motor aplica las reglas en orden a un archivo JSON o XML.',
    ),
    t(
      'Each run stores the input, the result and the rules applied, ready to download.',
      'Chaque exécution conserve l’entrée, le résultat et les règles appliquées, prêts à télécharger.',
      'Ogni esecuzione conserva l’input, il risultato e le regole applicate, pronti da scaricare.',
      'Jede Ausführung speichert Eingabe, Ergebnis und angewandte Regeln, bereit zum Herunterladen.',
      'Cada ejecución guarda la entrada, el resultado y las reglas aplicadas, listos para descargar.',
    ),
  ],
  choices: [
    {
      title: t(
        'Keep everything about a run',
        'Tout garder d’une exécution',
        'Conservare tutto di un’esecuzione',
        'Alles zu einer Ausführung behalten',
        'Guardar todo de una ejecución',
      ),
      text: t(
        'A failed run stays in the history too, so an error can be understood later.',
        'Une exécution en erreur reste aussi dans l’historique, pour comprendre le problème plus tard.',
        'Anche un’esecuzione fallita resta nella cronologia, così l’errore si può capire più tardi.',
        'Auch eine fehlgeschlagene Ausführung bleibt im Verlauf, damit sich der Fehler später nachvollziehen lässt.',
        'Una ejecución fallida también queda en el historial, para poder entender el error más tarde.',
      ),
    },
    {
      title: t(
        'Test on a real database',
        'Tester sur une vraie base',
        'Testare su un vero database',
        'Mit einer echten Datenbank testen',
        'Probar con una base de datos real',
      ),
      text: t(
        'Integration tests start a disposable PostgreSQL in Docker instead of simulating it.',
        'Les tests d’intégration démarrent un PostgreSQL jetable dans Docker au lieu de le simuler.',
        'I test di integrazione avviano un PostgreSQL usa e getta in Docker invece di simularlo.',
        'Die Integrationstests starten ein Wegwerf-PostgreSQL in Docker, statt es zu simulieren.',
        'Las pruebas de integración arrancan un PostgreSQL desechable en Docker en lugar de simularlo.',
      ),
    },
    {
      title: t(
        'Each user sees only their work',
        'Chacun ne voit que son travail',
        'Ognuno vede solo il proprio lavoro',
        'Alle sehen nur die eigene Arbeit',
        'Cada uno ve solo su trabajo',
      ),
      text: t(
        'Access is checked on the server. Administrators manage accounts and see overall figures, not personal processes.',
        'L’accès est vérifié côté serveur. Les administrateurs gèrent les comptes et voient les chiffres globaux, pas les traitements personnels.',
        'L’accesso è verificato sul server. Gli amministratori gestiscono gli account e vedono i dati complessivi, non i trattamenti personali.',
        'Der Zugriff wird auf dem Server geprüft. Administratoren verwalten Konten und sehen Gesamtzahlen, nicht die persönlichen Abläufe.',
        'El acceso se comprueba en el servidor. Los administradores gestionan las cuentas y ven las cifras globales, no los procesos personales.',
      ),
    },
  ],
  result: t(
    'The project was approved by our supervisor at the end of the month. 116 back-end tests and 36 front-end tests run on every push.',
    'Le projet a été validé par notre encadrant à la fin du mois. 116 tests back-end et 36 tests front-end tournent à chaque push.',
    'Il progetto è stato approvato dal nostro tutor alla fine del mese. 116 test back-end e 36 test front-end girano a ogni push.',
    'Das Projekt wurde am Ende des Monats von unserem Betreuer abgenommen. 116 Back-End-Tests und 36 Front-End-Tests laufen bei jedem Push.',
    'Nuestro tutor aprobó el proyecto al final del mes. 116 pruebas de back-end y 36 de front-end se ejecutan en cada push.',
  ),
  limits: t(
    'The engine knows four kinds of rule, and the small trend charts on the dashboards still show sample values. I would compute them from the history, then add conditions so that a rule applies only to some records.',
    'Le moteur connaît quatre types de règles, et les petites courbes des tableaux de bord affichent encore des valeurs d’exemple. Je les calculerais à partir de l’historique, puis j’ajouterais des conditions pour qu’une règle ne vise que certaines données.',
    'Il motore conosce quattro tipi di regole, e i piccoli grafici delle dashboard mostrano ancora valori di esempio. Li calcolerei dalla cronologia, poi aggiungerei condizioni perché una regola riguardi solo alcuni dati.',
    'Die Engine kennt vier Arten von Regeln, und die kleinen Trendkurven der Dashboards zeigen noch Beispielwerte. Ich würde sie aus dem Verlauf berechnen und dann Bedingungen ergänzen, damit eine Regel nur für bestimmte Datensätze gilt.',
    'El motor conoce cuatro tipos de reglas, y los pequeños gráficos de los paneles todavía muestran valores de ejemplo. Los calcularía a partir del historial y luego añadiría condiciones para que una regla afecte solo a algunos datos.',
  ),
  shots: [
    shot(
      'data-transformer-1',
      1264,
      575,
      t(
        'One run: rules, input and output',
        'Une exécution : règles, entrée et sortie',
        'Un’esecuzione: regole, input e output',
        'Eine Ausführung: Regeln, Eingabe und Ausgabe',
        'Una ejecución: reglas, entrada y salida',
      ),
    ),
    shot(
      'data-transformer-2',
      1264,
      575,
      t(
        'The rule chain of a process',
        'La chaîne de règles d’un traitement',
        'La catena di regole di un trattamento',
        'Die Regelkette eines Ablaufs',
        'La cadena de reglas de un proceso',
      ),
    ),
    shot(
      'data-transformer-3',
      1264,
      575,
      t(
        'A user’s dashboard',
        'Le tableau de bord d’un utilisateur',
        'La dashboard di un utente',
        'Das Dashboard eines Benutzers',
        'El panel de un usuario',
      ),
    ),
  ],
};
