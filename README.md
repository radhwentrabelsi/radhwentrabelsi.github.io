# Portfolio de Radhwen Trabelsi

Mon site personnel, en anglais et en français : **[radhwent.github.io](https://radhwent.github.io)**

Le titre de l'accueil passe par les quatre règles de mon projet [Data Transformer](https://github.com/RadhwenT/Data-Transformer) (renommer, réunir, mettre en majuscules, reformater une date). Chaque règle peut être coupée pour voir la donnée brute.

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
├── content/    le contenu : projets, parcours, textes des deux langues
├── core/       la langue, le thème et les règles du titre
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
