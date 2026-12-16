import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

const project = () => import('./pages/project/project').then((m) => m.ProjectPage);
const notFound = () => import('./pages/not-found').then((m) => m.NotFound);

// L'anglais est à la racine, le français sous /fr : chaque langue a sa propre adresse à partager.
export const routes: Routes = [
  { path: '', component: Home, data: { lang: 'en' } },
  { path: 'projects/:slug', loadComponent: project, data: { lang: 'en' } },
  { path: 'fr', component: Home, data: { lang: 'fr' } },
  { path: 'fr/projets/:slug', loadComponent: project, data: { lang: 'fr' } },
  { path: '404', loadComponent: notFound, data: { lang: 'en' } },
  { path: '**', loadComponent: notFound, data: { lang: 'en' } },
];
