import { same, t } from '../text';
import { CaseStudy } from '../types';
import { shot } from './shot';

export const medibook: CaseStudy = {
  context: t(
    'Distributed applications course, IIT, 2026',
    'Module Applications réparties, IIT, 2026',
    'Corso di Applicazioni distribuite, IIT, 2026',
    'Kurs Verteilte Anwendungen, IIT, 2026',
    'Asignatura de Aplicaciones distribuidas, IIT, 2026',
  ),
  team: t(
    'Individual project',
    'Projet individuel',
    'Progetto individuale',
    'Einzelprojekt',
    'Proyecto individual',
  ),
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
  numbers: [
    {
      value: same('4'),
      label: t(
        'services, each with its own database',
        'services, chacun avec sa base',
        'servizi, ognuno con il suo database',
        'Dienste, jeder mit eigener Datenbank',
        'servicios, cada uno con su base de datos',
      ),
    },
    {
      value: same('13'),
      label: t(
        'containers, one command to start',
        'conteneurs, une commande pour démarrer',
        'container, un comando per partire',
        'Container, ein Befehl zum Starten',
        'contenedores, un comando para arrancar',
      ),
    },
    {
      value: same('85'),
      label: t(
        'automated API tests',
        'tests automatisés de l’API',
        'test automatici dell’API',
        'automatisierte API-Tests',
        'pruebas automatizadas de la API',
      ),
    },
  ],
  problem: t(
    'Booking an appointment touches patients, schedules, visits and payments. In a single program, a fault in billing can stop bookings. The goal was to separate these areas while keeping one consistent journey for the patient.',
    'Un rendez-vous touche aux patients, aux agendas, aux visites et aux paiements. Dans un seul programme, une panne de la facturation peut bloquer les réservations. Le but était de séparer ces domaines tout en gardant un parcours cohérent pour le patient.',
    'Una prenotazione riguarda pazienti, agende, visite e pagamenti. In un unico programma, un guasto alla fatturazione può bloccare le prenotazioni. L’obiettivo era separare questi ambiti mantenendo un percorso coerente per il paziente.',
    'Ein Termin betrifft Patienten, Kalender, Sprechstunden und Zahlungen. In einem einzigen Programm kann ein Fehler in der Abrechnung die Buchungen blockieren. Ziel war es, diese Bereiche zu trennen und dem Patienten trotzdem einen durchgängigen Ablauf zu bieten.',
    'Una cita afecta a pacientes, agendas, visitas y pagos. En un solo programa, un fallo en la facturación puede bloquear las reservas. El objetivo era separar estas áreas manteniendo un recorrido coherente para el paciente.',
  ),
  how: [
    t(
      'Every request enters through an API gateway, which finds the right service by name in a Eureka directory.',
      'Chaque requête entre par une API Gateway, qui trouve le bon service par son nom dans un annuaire Eureka.',
      'Ogni richiesta entra da un API Gateway, che trova il servizio giusto per nome in un registro Eureka.',
      'Jede Anfrage kommt über ein API-Gateway herein, das den richtigen Dienst anhand seines Namens in einem Eureka-Verzeichnis findet.',
      'Cada petición entra por una API Gateway, que encuentra el servicio adecuado por su nombre en un directorio Eureka.',
    ),
    t(
      'When a patient books, the visit service checks the patient and reserves the slot by calling the other services.',
      'Quand un patient réserve, le service des visites vérifie le patient et réserve le créneau en appelant les autres services.',
      'Quando un paziente prenota, il servizio delle visite verifica il paziente e riserva l’orario chiamando gli altri servizi.',
      'Wenn ein Patient bucht, prüft der Termindienst den Patienten und reserviert die Uhrzeit, indem er die anderen Dienste aufruft.',
      'Cuando un paciente reserva, el servicio de visitas comprueba el paciente y reserva el hueco llamando a los demás servicios.',
    ),
    t(
      'When the visit ends, the invoice is issued at the rate of the doctor’s speciality.',
      'À la fin de la consultation, la facture est émise au tarif de la spécialité du médecin.',
      'Al termine della visita, la fattura viene emessa alla tariffa della specialità del medico.',
      'Nach der Sprechstunde wird die Rechnung zum Satz des jeweiligen Fachgebiets erstellt.',
      'Al terminar la visita, la factura se emite con la tarifa de la especialidad del médico.',
    ),
  ],
  choices: [
    {
      title: t(
        'One database per service',
        'Une base par service',
        'Un database per servizio',
        'Eine Datenbank pro Dienst',
        'Una base de datos por servicio',
      ),
      text: t(
        'No service reads another’s tables. Each one uses its own engine: MySQL, PostgreSQL or MongoDB.',
        'Aucun service ne lit les tables d’un autre. Chacun a son propre moteur : MySQL, PostgreSQL ou MongoDB.',
        'Nessun servizio legge le tabelle di un altro. Ognuno ha il proprio motore: MySQL, PostgreSQL o MongoDB.',
        'Kein Dienst liest die Tabellen eines anderen. Jeder nutzt sein eigenes System: MySQL, PostgreSQL oder MongoDB.',
        'Ningún servicio lee las tablas de otro. Cada uno usa su propio motor: MySQL, PostgreSQL o MongoDB.',
      ),
    },
    {
      title: t(
        'Rules enforced by the services',
        'Des règles appliquées par les services',
        'Regole applicate dai servizi',
        'Regeln, die die Dienste durchsetzen',
        'Reglas aplicadas por los servicios',
      ),
      text: t(
        'Slots never overlap for a doctor, cancelling stops 24 hours before, and a visit has exactly one invoice. The interface cannot bypass any of them.',
        'Pas de créneaux qui se chevauchent pour un médecin, plus d’annulation à moins de 24 heures, une seule facture par visite. L’interface ne peut contourner aucune règle.',
        'Nessuna sovrapposizione di orari per un medico, annullamento possibile fino a 24 ore prima, una sola fattura per visita. L’interfaccia non può aggirare nessuna regola.',
        'Keine überlappenden Termine für einen Arzt, Absage nur bis 24 Stunden vorher, genau eine Rechnung pro Besuch. Die Oberfläche kann keine dieser Regeln umgehen.',
        'Sin horarios solapados para un médico, cancelación hasta 24 horas antes y una sola factura por visita. La interfaz no puede saltarse ninguna regla.',
      ),
    },
    {
      title: t(
        'Settings kept apart',
        'Une configuration à part',
        'Configurazione separata',
        'Getrennte Konfiguration',
        'Configuración aparte',
      ),
      text: t(
        'All settings live in a separate Git repository, read at startup by a configuration server.',
        'Tous les réglages sont dans un dépôt Git séparé, lu au démarrage par un serveur de configuration.',
        'Tutte le impostazioni sono in un repository Git separato, letto all’avvio da un server di configurazione.',
        'Alle Einstellungen liegen in einem eigenen Git-Repository, das ein Konfigurationsserver beim Start liest.',
        'Todos los ajustes están en un repositorio Git separado, que un servidor de configuración lee al arrancar.',
      ),
    },
  ],
  result: t(
    'The whole platform, interface included, starts with one Docker Compose command. 85 Postman tests replay the rules, and a demo data set fills it in seconds.',
    'Toute la plateforme, interface comprise, démarre avec une commande Docker Compose. 85 tests Postman rejouent les règles, et un jeu de démonstration la remplit en quelques secondes.',
    'L’intera piattaforma, interfaccia compresa, parte con un solo comando Docker Compose. 85 test Postman ripercorrono le regole e un set di dati dimostrativi la riempie in pochi secondi.',
    'Die gesamte Plattform samt Oberfläche startet mit einem einzigen Docker-Compose-Befehl. 85 Postman-Tests spielen die Regeln durch, und ein Demo-Datensatz füllt sie in Sekunden.',
    'Toda la plataforma, interfaz incluida, arranca con un solo comando de Docker Compose. 85 pruebas de Postman repasan las reglas y un juego de datos de demostración la llena en segundos.',
  ),
  limits: t(
    'There is no sign-in yet, and the services call each other directly. I would add authentication at the gateway, then a message queue so that billing can fail without delaying the end of a visit.',
    'Il n’y a pas encore de connexion, et les services s’appellent directement. J’ajouterais une authentification à la Gateway, puis une file de messages pour qu’une panne de la facturation ne retarde pas la fin d’une visite.',
    'Non c’è ancora un login e i servizi si chiamano direttamente. Aggiungerei l’autenticazione nel Gateway, poi una coda di messaggi, così un guasto alla fatturazione non ritarderebbe la fine di una visita.',
    'Es gibt noch keine Anmeldung, und die Dienste rufen sich direkt auf. Ich würde eine Authentifizierung am Gateway ergänzen, dann eine Nachrichtenwarteschlange, damit ein Ausfall der Abrechnung das Ende eines Termins nicht verzögert.',
    'Todavía no hay inicio de sesión y los servicios se llaman directamente. Añadiría autenticación en la Gateway y después una cola de mensajes, para que un fallo de la facturación no retrase el final de una visita.',
  ),
  shots: [
    shot(
      'medibook-1',
      1600,
      1000,
      t(
        'Booking: patient, doctor, then a free slot',
        'Réserver : le patient, le médecin, puis un créneau libre',
        'Prenotare: il paziente, il medico, poi un orario libero',
        'Buchen: Patient, Arzt, dann eine freie Uhrzeit',
        'Reservar: el paciente, el médico y un hueco libre',
      ),
    ),
    shot(
      'medibook-2',
      1600,
      1000,
      t(
        'Planned visits, to close or cancel',
        'Les rendez-vous prévus, à terminer ou à annuler',
        'Le visite previste, da concludere o annullare',
        'Geplante Termine, zum Abschließen oder Absagen',
        'Las visitas previstas, para cerrar o cancelar',
      ),
    ),
    shot(
      'medibook-3',
      1600,
      1000,
      t(
        'Doctors and their next free slot',
        'Les médecins et leur prochain créneau libre',
        'I medici e il loro prossimo orario libero',
        'Die Ärzte und ihr nächster freier Termin',
        'Los médicos y su próximo hueco libre',
      ),
    ),
  ],
};
