import { same, t } from '../text';
import { CaseStudy } from '../types';
import { shot } from './shot';

export const techshop: CaseStudy = {
  context: t(
    'Second-year project, IIT',
    'Projet de 2e année, IIT',
    'Progetto del 2° anno, IIT',
    'Projekt im 2. Studienjahr, IIT',
    'Proyecto de 2.º curso, IIT',
  ),
  team: t(
    'School project',
    'Projet d’études',
    'Progetto universitario',
    'Studienprojekt',
    'Proyecto universitario',
  ),
  stack: [
    'C#',
    'ASP.NET Core MVC',
    'Entity Framework Core',
    'ADO.NET',
    'SQL Server',
    'xUnit',
    'Docker',
  ],
  numbers: [
    {
      value: same('74'),
      label: t(
        'automated tests',
        'tests automatisés',
        'test automatici',
        'automatisierte Tests',
        'pruebas automatizadas',
      ),
    },
    {
      value: same('1'),
      label: t(
        'stock for the counter and the web',
        'seul stock, pour le magasin et le web',
        'solo magazzino, per il negozio e il web',
        'Lager für Laden und Web',
        'solo stock, para la tienda y la web',
      ),
    },
    {
      value: t('19%', '19 %', '19%', '19 %', '19 %'),
      label: t(
        'VAT, then stamp duty, on each invoice',
        'de TVA, puis le timbre fiscal, sur chaque facture',
        'di IVA, poi il bollo, su ogni fattura',
        'Mehrwertsteuer, dann Stempelsteuer, je Rechnung',
        'de IVA, y el timbre fiscal, en cada factura',
      ),
    },
  ],
  problem: t(
    'A store sells at the counter and online from the same stock. Prices, stock and invoices must stay right on both sides.',
    'Un magasin vend au comptoir et en ligne à partir du même stock. Les prix, le stock et les factures doivent rester justes des deux côtés.',
    'Un negozio vende al banco e online dallo stesso magazzino. Prezzi, scorte e fatture devono restare corretti da entrambe le parti.',
    'Ein Geschäft verkauft im Laden und online aus demselben Lager. Preise, Bestände und Rechnungen müssen auf beiden Seiten stimmen.',
    'Una tienda vende en el mostrador y en línea con el mismo stock. Los precios, las existencias y las facturas deben ser correctos en ambos lados.',
  ),
  how: [
    t(
      'Customers browse, fill a cart limited to the available stock, order and follow the delivery.',
      'Les clients parcourent le catalogue, remplissent un panier limité au stock, commandent et suivent la livraison.',
      'I clienti sfogliano il catalogo, riempiono un carrello limitato alle scorte, ordinano e seguono la consegna.',
      'Kunden stöbern im Katalog, füllen einen auf den Bestand begrenzten Warenkorb, bestellen und verfolgen die Lieferung.',
      'Los clientes recorren el catálogo, llenan un carrito limitado al stock, hacen el pedido y siguen la entrega.',
    ),
    t(
      'The administrator approves orders, assigns a courier, sells in store and manages products.',
      'L’administrateur valide les commandes, affecte un livreur, vend en magasin et gère les produits.',
      'L’amministratore approva gli ordini, assegna un corriere, vende in negozio e gestisce i prodotti.',
      'Der Administrator gibt Bestellungen frei, weist einen Kurier zu, verkauft im Laden und verwaltet die Produkte.',
      'El administrador valida los pedidos, asigna un repartidor, vende en tienda y gestiona los productos.',
    ),
    t(
      'Invoices work back from the tax-inclusive price, with 19% VAT and stamp duty, to the thousandth of a dinar.',
      'Les factures partent du prix TTC, avec la TVA à 19 % et le timbre fiscal, au millime près.',
      'Le fatture partono dal prezzo tasse incluse, con IVA al 19% e bollo, al millesimo di dinaro.',
      'Die Rechnungen gehen vom Bruttopreis aus, mit 19 % Mehrwertsteuer und Stempelsteuer, auf den Tausendstel Dinar genau.',
      'Las facturas parten del precio con impuestos, con IVA del 19 % y timbre fiscal, a la milésima de dinar.',
    ),
  ],
  choices: [
    {
      title: t(
        'Freeze the price at the sale',
        'Figer le prix à la vente',
        'Fissare il prezzo alla vendita',
        'Den Preis beim Verkauf festhalten',
        'Fijar el precio en la venta',
      ),
      text: t(
        'A later price change never alters a past sale or its invoice.',
        'Un changement de prix ne modifie jamais une vente passée ni sa facture.',
        'Un cambio di prezzo successivo non modifica mai una vendita passata né la sua fattura.',
        'Eine spätere Preisänderung ändert nie einen früheren Verkauf oder dessen Rechnung.',
        'Un cambio de precio posterior nunca modifica una venta pasada ni su factura.',
      ),
    },
    {
      title: t(
        'Two ways to reach the data',
        'Deux accès aux données',
        'Due modi di accedere ai dati',
        'Zwei Wege zu den Daten',
        'Dos formas de acceder a los datos',
      ),
      text: t(
        'Entity Framework for sales and invoices, plain ADO.NET for brands and categories. I used both on purpose, to learn both.',
        'Entity Framework pour les ventes et les factures, ADO.NET pour les marques et les catégories. J’ai utilisé les deux exprès, pour apprendre les deux.',
        'Entity Framework per vendite e fatture, ADO.NET per marche e categorie. Ho usato entrambi apposta, per imparare entrambi.',
        'Entity Framework für Verkäufe und Rechnungen, reines ADO.NET für Marken und Kategorien. Ich habe bewusst beide genutzt, um beide zu lernen.',
        'Entity Framework para las ventas y las facturas, ADO.NET para las marcas y las categorías. Usé los dos a propósito, para aprender los dos.',
      ),
    },
  ],
  result: t(
    '74 tests run on every push, part of them against a real SQL Server.',
    '74 tests tournent à chaque push, dont une partie sur un vrai SQL Server.',
    '74 test girano a ogni push, in parte su un vero SQL Server.',
    '74 Tests laufen bei jedem Push, ein Teil davon gegen einen echten SQL Server.',
    '74 pruebas se ejecutan en cada push, parte de ellas en un SQL Server real.',
  ),
  limits: t(
    'There is no online payment. That would be the next step.',
    'Il n’y a pas de paiement en ligne. Ce serait la prochaine étape.',
    'Non c’è il pagamento online. Sarebbe il prossimo passo.',
    'Es gibt keine Online-Zahlung. Das wäre der nächste Schritt.',
    'No hay pago en línea. Sería el siguiente paso.',
  ),
  shots: [
    shot(
      'techshop-1',
      1264,
      575,
      t(
        'The online shop',
        'La boutique en ligne',
        'Il negozio online',
        'Der Online-Shop',
        'La tienda en línea',
      ),
    ),
    shot(
      'techshop-2',
      1264,
      575,
      t(
        'The administrator’s dashboard',
        'Le tableau de bord de l’administrateur',
        'La dashboard dell’amministratore',
        'Das Dashboard des Administrators',
        'El panel del administrador',
      ),
    ),
    shot(
      'techshop-3',
      1264,
      575,
      t(
        'An invoice with VAT and stamp duty',
        'Une facture avec TVA et timbre fiscal',
        'Una fattura con IVA e bollo',
        'Eine Rechnung mit Mehrwertsteuer und Stempelsteuer',
        'Una factura con IVA y timbre fiscal',
      ),
    ),
  ],
};
