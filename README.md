# Portfolio de Radhwen Trabelsi

Mon site personnel, en anglais et en français : **[radhwentrabelsi.github.io](https://radhwentrabelsi.github.io)**

Huit études de cas, les compétences reliées aux projets, la formation matière par matière, les certificats et le parcours.

## Technique

- **Angular 22** : composants autonomes, signaux, routes chargées à la demande
- **Pages écrites en HTML au build** (prérendu) : affichage rapide, pas de serveur à payer
- **Deux langues, deux adresses** : `/` en anglais, `/fr` en français
- **Mode clair et sombre**, selon le système puis selon le choix du visiteur
- **Schémas en HTML et CSS**, sans bibliothèque de graphiques
- **Tests Vitest**, puis publication sur GitHub Pages avec GitHub Actions

## Organisation

```
src/app/
├── content/    le contenu : projets, formation, certificats, parcours, textes
├── core/       la langue, le thème et l'ouverture des images en grand
├── figures/    le schéma de chaque projet
├── layout/     l'en-tête et le pied de page
└── pages/      l'accueil (une section par fichier), la page d'un projet, la page 404
```

Pour ajouter un projet, il suffit de compléter `content/projects.ts` : sa page est créée dans les deux langues.

## Lancer le projet

Il faut Node.js 22 ou plus récent.

```bash
npm install
npm start       # http://localhost:4200
npm test
npm run build   # site prêt à publier dans dist/portfolio/browser
```
