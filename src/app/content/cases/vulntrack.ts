import { same, t } from '../text';
import { CaseStudy } from '../types';

export const vulntrack: CaseStudy = {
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
  stack: ['Java 25', 'Spring Boot 4', 'Spring Cloud', 'MySQL', 'MongoDB', 'Docker', 'Swagger'],
  numbers: [
    {
      value: same('2'),
      label: t(
        'microservices, MySQL and MongoDB',
        'microservices, MySQL et MongoDB',
        'microservizi, MySQL e MongoDB',
        'Microservices, MySQL und MongoDB',
        'microservicios, MySQL y MongoDB',
      ),
    },
    {
      value: same('8'),
      label: t(
        'containers started together',
        'conteneurs lancés ensemble',
        'container avviati insieme',
        'Container, gemeinsam gestartet',
        'contenedores arrancados juntos',
      ),
    },
    {
      value: t('7 days', '7 jours', '7 giorni', '7 Tage', '7 días'),
      label: t(
        'at most to fix a critical flaw',
        'au plus pour corriger une faille critique',
        'al massimo per correggere una falla critica',
        'höchstens, um eine kritische Lücke zu schließen',
        'como máximo para corregir un fallo crítico',
      ),
    },
  ],
  problem: t(
    'A company may have servers, workstations and network devices, each with its own known flaws. Without one list and clear deadlines, the dangerous ones wait alongside the harmless ones.',
    'Une entreprise peut avoir des serveurs, des postes et des équipements réseau, chacun avec ses failles connues. Sans liste commune ni délais clairs, les plus dangereuses attendent avec les autres.',
    'Un’azienda può avere server, postazioni e apparati di rete, ciascuno con le sue falle note. Senza un elenco comune e scadenze chiare, quelle pericolose aspettano insieme a quelle innocue.',
    'Ein Unternehmen kann Server, Arbeitsplätze und Netzwerkgeräte haben, jedes mit eigenen bekannten Schwachstellen. Ohne gemeinsame Liste und klare Fristen warten die gefährlichen neben den harmlosen.',
    'Una empresa puede tener servidores, puestos y equipos de red, cada uno con sus fallos conocidos. Sin una lista común ni plazos claros, los peligrosos esperan junto a los inofensivos.',
  ),
  how: [
    t(
      'One service holds the machines in MySQL, the other the flaws in MongoDB.',
      'Un service gère les machines dans MySQL, l’autre les failles dans MongoDB.',
      'Un servizio gestisce le macchine in MySQL, l’altro le falle in MongoDB.',
      'Ein Dienst verwaltet die Geräte in MySQL, der andere die Schwachstellen in MongoDB.',
      'Un servicio gestiona los equipos en MySQL y el otro los fallos en MongoDB.',
    ),
    t(
      'A new flaw gets its severity from its CVSS score, then a deadline.',
      'Une nouvelle faille reçoit une gravité selon son score CVSS, puis une date limite.',
      'Una nuova falla riceve una gravità in base al punteggio CVSS, poi una scadenza.',
      'Eine neue Schwachstelle erhält ihren Schweregrad aus dem CVSS-Wert und dann eine Frist.',
      'Un nuevo fallo recibe una gravedad según su puntuación CVSS y después una fecha límite.',
    ),
    t(
      'A report sums up the risk of a machine: open flaws, late ones and the highest score.',
      'Un rapport résume le risque d’une machine : failles ouvertes, en retard, et score le plus élevé.',
      'Un rapporto riassume il rischio di una macchina: falle aperte, in ritardo e punteggio più alto.',
      'Ein Bericht fasst das Risiko eines Geräts zusammen: offene und überfällige Schwachstellen sowie der höchste Wert.',
      'Un informe resume el riesgo de un equipo: fallos abiertos, atrasados y la puntuación más alta.',
    ),
  ],
  choices: [
    {
      title: t(
        'Deadlines that follow the risk',
        'Des délais qui suivent le risque',
        'Scadenze che seguono il rischio',
        'Fristen, die dem Risiko folgen',
        'Plazos que siguen el riesgo',
      ),
      text: t(
        'From 180 days for a low severity down to 7 for a critical one, and half as long in production.',
        'De 180 jours pour une gravité faible à 7 pour une gravité critique, et deux fois moins en production.',
        'Da 180 giorni per una gravità bassa a 7 per una critica, e la metà in produzione.',
        'Von 180 Tagen bei niedrigem bis zu 7 bei kritischem Schweregrad, und halb so lang in der Produktion.',
        'De 180 días para una gravedad baja a 7 para una crítica, y la mitad en producción.',
      ),
    },
    {
      title: t(
        'No skipped steps',
        'Aucune étape sautée',
        'Nessun passaggio saltato',
        'Kein Schritt wird übersprungen',
        'Ningún paso saltado',
      ),
      text: t(
        'A flaw goes from open to in progress to fixed. Any other change is refused.',
        'Une faille passe d’ouverte à en cours, puis à corrigée. Tout autre changement est refusé.',
        'Una falla passa da aperta a in corso, poi a corretta. Ogni altro cambiamento è rifiutato.',
        'Eine Schwachstelle geht von offen zu in Arbeit und dann zu behoben. Jede andere Änderung wird abgelehnt.',
        'Un fallo pasa de abierto a en curso y luego a corregido. Cualquier otro cambio se rechaza.',
      ),
    },
    {
      title: t(
        'Safe deletion',
        'Une suppression sûre',
        'Eliminazione sicura',
        'Sicheres Löschen',
        'Eliminación segura',
      ),
      text: t(
        'A machine cannot be deleted while it still has an open flaw.',
        'Une machine ne peut pas être supprimée tant qu’une de ses failles est ouverte.',
        'Una macchina non può essere eliminata finché ha una falla aperta.',
        'Ein Gerät kann nicht gelöscht werden, solange eine Schwachstelle offen ist.',
        'Un equipo no se puede eliminar mientras tenga un fallo abierto.',
      ),
    },
  ],
  result: t(
    'Eight containers start together and load 20 real published vulnerabilities as sample data. Both APIs are documented with Swagger.',
    'Huit conteneurs démarrent ensemble et chargent 20 vulnérabilités réelles et publiées comme exemples. Les deux API sont documentées avec Swagger.',
    'Otto container partono insieme e caricano 20 vulnerabilità reali e pubblicate come dati di esempio. Entrambe le API sono documentate con Swagger.',
    'Acht Container starten gemeinsam und laden 20 echte, veröffentlichte Schwachstellen als Beispieldaten. Beide APIs sind mit Swagger dokumentiert.',
    'Ocho contenedores arrancan juntos y cargan 20 vulnerabilidades reales y publicadas como datos de ejemplo. Las dos API están documentadas con Swagger.',
  ),
  limits: t(
    'It has no screens: everything goes through the API. Flaws are also entered by hand, and I would import them from a public CVE database.',
    'Il n’a pas d’écrans : tout passe par l’API. Les failles sont aussi saisies à la main, et je les importerais depuis une base publique de CVE.',
    'Non ha schermate: tutto passa per l’API. Inoltre le falle si inseriscono a mano, e io le importerei da un database pubblico di CVE.',
    'Es gibt keine Oberfläche: Alles läuft über die API. Außerdem werden die Schwachstellen von Hand eingetragen; ich würde sie aus einer öffentlichen CVE-Datenbank importieren.',
    'No tiene pantallas: todo pasa por la API. Además, los fallos se introducen a mano, y yo los importaría de una base pública de CVE.',
  ),
  shots: [],
};
