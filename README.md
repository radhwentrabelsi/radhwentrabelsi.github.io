# Portfolio de Radhwen Trabelsi

Mon site personnel, en cinq langues : **[radhwentrabelsi.github.io](https://radhwentrabelsi.github.io)**

Neuf projets en orbite, quinze certificats, les compétences reliées aux projets, la formation matière par matière et le parcours.

## Technique

- **Angular 22** : composants autonomes, signaux, routes chargées à la demande
- **Pages écrites en HTML au build** (prérendu) : affichage rapide, pas de serveur à payer
- **Cinq langues, cinq adresses** : `/` en anglais, puis `/fr`, `/it`, `/de` et `/es`
- **Mode clair et sombre**, selon le système puis selon le choix du visiteur
- **Animations sans bibliothèque** : SVG, CSS et canvas ; un bouton les met en pause, et elles restent coupées si le système le demande
- **Tri en direct** de 156 barres par quatre algorithmes : tri rapide, fusion, par tas et par insertion
- **Tests Vitest**, puis publication sur GitHub Pages avec GitHub Actions

## Organisation

```
src/app/
├── content/    le contenu : projets, études de cas, certificats, formation, parcours, textes (ui/)
├── core/       la langue, le thème, les animations, la partie affichée, les images en grand
├── figures/    le schéma animé de chaque projet
├── layout/     le ciel, l'en-tête, le pied de page et la visionneuse
├── motion/     les outils communs aux animations
└── pages/      l'accueil (une section par fichier), la page d'un projet, la page 404
scripts/        le plan du site, écrit après le build
```

Un texte s'écrit toujours avec `t(anglais, français, italien, allemand, espagnol)` : un test vérifie qu'aucune langue ne manque.

Pour ajouter un projet :

1. sa carte dans `content/projects.ts`
2. son étude de cas dans `content/cases/`
3. son schéma dans `figures/`, avec ses mots dans `content/ui/`
4. sa place sur une orbite dans `pages/home/orbits.ts`

Ses pages sont alors créées dans les cinq langues.

Le chemin des fichiers de `public/certificates/`, `public/shots/` et `public/cv/` ne doit pas changer : il est écrit dans les CV.

## Lancer le projet

Il faut Node.js 22 ou plus récent.

```bash
npm install
npm start       # http://localhost:4200
npm test
npm run build   # site prêt à publier dans dist/portfolio/browser
```

Polices : Archivo et Martian Mono, sous licence SIL Open Font License (dans `public/fonts/`).
