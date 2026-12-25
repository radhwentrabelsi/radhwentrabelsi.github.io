import { same, t } from '../text';
import { CaseStudy } from '../types';
import { shot } from './shot';

export const zeroFuite: CaseStudy = {
  context: t(
    'Machine learning course, IIT, 2026',
    'Module Machine Learning, IIT, 2026',
    'Corso di Machine Learning, IIT, 2026',
    'Kurs Machine Learning, IIT, 2026',
    'Asignatura de Machine Learning, IIT, 2026',
  ),
  team: t(
    'Five students',
    'Cinq étudiants',
    'Cinque studenti',
    'Fünf Studierende',
    'Cinco estudiantes',
  ),
  stack: ['Python', 'scikit-learn', 'pandas', 'Streamlit'],
  numbers: [
    {
      value: t('119,390', '119 390', '119.390', '119.390', '119.390'),
      label: t(
        'real bookings in the data',
        'réservations réelles dans les données',
        'prenotazioni reali nei dati',
        'echte Buchungen in den Daten',
        'reservas reales en los datos',
      ),
    },
    {
      value: t('0.672', '0,672', '0,672', '0,672', '0,672'),
      label: t(
        'best F1 score, on the 2017 bookings',
        'meilleur F1, sur les réservations de 2017',
        'miglior F1, sulle prenotazioni del 2017',
        'bester F1-Wert, mit den Buchungen von 2017',
        'mejor F1, con las reservas de 2017',
      ),
    },
    {
      value: same('13'),
      label: t(
        'facts asked at booking time',
        'informations demandées à la réservation',
        'informazioni chieste alla prenotazione',
        'Angaben, abgefragt bei der Buchung',
        'datos pedidos al reservar',
      ),
    },
  ],
  problem: t(
    'In the data we used, 37% of bookings end up cancelled. A cancellation nobody expected leaves a room empty; a false alarm can force the hotel to move a guest elsewhere. The revenue manager needs an estimate on the day the booking is made, not on the day of arrival.',
    'Dans les données utilisées, 37 % des réservations finissent annulées. Une annulation imprévue laisse une chambre vide ; une fausse alerte peut obliger à reloger un client. Le responsable des revenus a besoin d’une estimation le jour de la réservation, pas le jour de l’arrivée.',
    'Nei dati che abbiamo usato, il 37% delle prenotazioni finisce cancellato. Una cancellazione inattesa lascia una camera vuota; un falso allarme può costringere l’hotel a trasferire un cliente altrove. Chi gestisce i ricavi ha bisogno di una stima il giorno della prenotazione, non il giorno dell’arrivo.',
    'In den verwendeten Daten werden 37 % der Buchungen am Ende storniert. Eine unerwartete Stornierung lässt ein Zimmer leer, ein Fehlalarm kann das Hotel zwingen, einen Gast woanders unterzubringen. Das Revenue-Management braucht die Schätzung am Tag der Buchung, nicht am Tag der Anreise.',
    'En los datos utilizados, el 37 % de las reservas acaba cancelándose. Una cancelación imprevista deja una habitación vacía; una falsa alarma puede obligar al hotel a alojar a un cliente en otro sitio. Quien gestiona los ingresos necesita una estimación el día de la reserva, no el de la llegada.',
  ),
  how: [
    t(
      'We started from 119,390 real bookings from two Portuguese hotels, a public dataset covering 2015 to 2017.',
      'Nous sommes partis de 119 390 réservations réelles de deux hôtels portugais, un jeu de données public qui couvre 2015 à 2017.',
      'Siamo partiti da 119.390 prenotazioni reali di due hotel portoghesi, un dataset pubblico che va dal 2015 al 2017.',
      'Ausgangspunkt waren 119.390 echte Buchungen von zwei portugiesischen Hotels, ein öffentlicher Datensatz von 2015 bis 2017.',
      'Partimos de 119.390 reservas reales de dos hoteles portugueses, un conjunto de datos público que va de 2015 a 2017.',
    ),
    t(
      'A scikit-learn pipeline fills the gaps, scales the numbers and encodes the categories. It is fitted on the training data only.',
      'Un pipeline scikit-learn complète les valeurs manquantes, met les nombres à l’échelle et encode les catégories. Il est ajusté uniquement sur les données d’entraînement.',
      'Una pipeline scikit-learn completa i valori mancanti, riporta i numeri alla stessa scala e codifica le categorie. È addestrata solo sui dati di training.',
      'Eine scikit-learn-Pipeline ergänzt fehlende Werte, skaliert die Zahlen und kodiert die Kategorien. Sie wird nur an den Trainingsdaten angepasst.',
      'Una pipeline de scikit-learn completa los valores que faltan, escala los números y codifica las categorías. Se ajusta solo con los datos de entrenamiento.',
    ),
    t(
      'The app asks for the 13 facts an employee knows at booking time, then shows a probability and a risk level.',
      'L’application demande les 13 informations qu’un employé connaît au moment de la réservation, puis affiche une probabilité et un niveau de risque.',
      'L’app chiede le 13 informazioni note al momento della prenotazione, poi mostra una probabilità e un livello di rischio.',
      'Die App fragt die 13 Angaben ab, die bei der Buchung bekannt sind, und zeigt dann eine Wahrscheinlichkeit und eine Risikostufe.',
      'La aplicación pide los 13 datos que se conocen al reservar y muestra una probabilidad y un nivel de riesgo.',
    ),
  ],
  choices: [
    {
      title: t(
        'Remove what leaks the answer',
        'Retirer ce qui donne la réponse',
        'Togliere ciò che rivela la risposta',
        'Entfernen, was die Antwort verrät',
        'Quitar lo que revela la respuesta',
      ),
      text: t(
        'One column, reservation_status, is the target under another name. We removed it, along with everything known only after the booking. The score drops, but it becomes honest.',
        'Une colonne, reservation_status, est la cible sous un autre nom. Nous l’avons retirée, avec tout ce qui n’est connu qu’après la réservation. Le score baisse, mais il devient honnête.',
        'Una colonna, reservation_status, è la risposta sotto un altro nome. L’abbiamo tolta, insieme a tutto ciò che si conosce solo dopo la prenotazione. Il punteggio scende, ma diventa onesto.',
        'Eine Spalte, reservation_status, ist die Zielgröße unter anderem Namen. Wir haben sie entfernt, zusammen mit allem, was erst nach der Buchung bekannt ist. Der Wert sinkt, aber er wird ehrlich.',
        'Una columna, reservation_status, es el objetivo con otro nombre. La quitamos, junto con todo lo que solo se conoce después de la reserva. La puntuación baja, pero se vuelve honesta.',
      ),
    },
    {
      title: t(
        'Split by time, not at random',
        'Découper par date, pas au hasard',
        'Dividere per data, non a caso',
        'Nach Datum teilen, nicht zufällig',
        'Separar por fecha, no al azar',
      ),
      text: t(
        'The model learns on the past and is tested on the following year, as it would be in real use.',
        'Le modèle apprend sur le passé et il est testé sur l’année suivante, comme dans un usage réel.',
        'Il modello impara dal passato ed è testato sull’anno successivo, come nell’uso reale.',
        'Das Modell lernt aus der Vergangenheit und wird am Folgejahr getestet, wie im echten Einsatz.',
        'El modelo aprende del pasado y se prueba con el año siguiente, como en un uso real.',
      ),
    },
    {
      title: t(
        'Judge on F1, not accuracy',
        'Juger sur le F1, pas sur l’exactitude',
        'Valutare con l’F1, non con l’accuratezza',
        'F1 statt Genauigkeit',
        'Evaluar con F1, no con la exactitud',
      ),
      text: t(
        'A model that always answers “kept” reaches 61% accuracy and finds no cancellation at all. F1 gives it zero.',
        'Un modèle qui répond toujours « maintenue » atteint 61 % d’exactitude sans trouver une seule annulation. Le F1 lui donne zéro.',
        'Un modello che risponde sempre «mantenuta» raggiunge il 61% di accuratezza senza trovare una sola cancellazione. L’F1 gli dà zero.',
        'Ein Modell, das immer „nicht storniert“ antwortet, erreicht 61 % Genauigkeit, ohne eine einzige Stornierung zu finden. Der F1-Wert gibt ihm null.',
        'Un modelo que siempre responde «se mantiene» alcanza un 61 % de exactitud sin encontrar ninguna cancelación. El F1 le da cero.',
      ),
    },
  ],
  result: t(
    'Logistic regression did best, with an F1 of 0.672, and it is also the easiest to explain to a hotel manager. The version in the app uses fewer inputs and reaches 0.630.',
    'La régression logistique obtient le meilleur F1, 0,672, et c’est aussi la plus simple à expliquer à un hôtelier. La version de l’application utilise moins d’informations et atteint 0,630.',
    'La regressione logistica ottiene il miglior F1, 0,672, ed è anche la più semplice da spiegare a un albergatore. La versione dell’app usa meno informazioni e raggiunge 0,630.',
    'Die logistische Regression erreicht den besten F1-Wert, 0,672, und lässt sich einem Hotelier auch am einfachsten erklären. Die Version in der App nutzt weniger Angaben und erreicht 0,630.',
    'La regresión logística obtiene el mejor F1, 0,672, y es también la más fácil de explicar a un hotelero. La versión de la aplicación usa menos datos y alcanza 0,630.',
  ),
  limits: t(
    'It finds only 25% of the cancellations on bookings made less than a week ahead, and it learned from two hotels in one country. The app says so on screen, and says it must not be used to refuse a guest.',
    'Il ne retrouve que 25 % des annulations pour les réservations faites moins d’une semaine avant, et il a appris sur deux hôtels d’un seul pays. L’application le dit à l’écran, et précise qu’elle ne doit pas servir à refuser un client.',
    'Trova solo il 25% delle cancellazioni per le prenotazioni fatte meno di una settimana prima, e ha imparato da due hotel di un solo paese. L’app lo dice sullo schermo, e precisa che non deve servire a rifiutare un cliente.',
    'Es findet nur 25 % der Stornierungen bei Buchungen, die weniger als eine Woche vorher eingehen, und es hat von zwei Hotels in einem einzigen Land gelernt. Die App sagt das auf dem Bildschirm und weist darauf hin, dass sie nicht dazu dienen darf, Gäste abzulehnen.',
    'Solo detecta el 25 % de las cancelaciones en reservas hechas con menos de una semana de antelación, y ha aprendido de dos hoteles de un solo país. La aplicación lo dice en pantalla y precisa que no debe servir para rechazar a un cliente.',
  ),
  shots: [
    shot(
      'zero-fuite-1',
      1200,
      1612,
      t(
        'A booking made 180 days ahead: 69% risk of cancellation',
        'Une réservation faite 180 jours à l’avance : 69 % de risque d’annulation',
        'Una prenotazione fatta 180 giorni prima: 69% di rischio di cancellazione',
        'Eine Buchung 180 Tage im Voraus: 69 % Stornierungsrisiko',
        'Una reserva hecha con 180 días de antelación: 69 % de riesgo de cancelación',
      ),
    ),
  ],
};
