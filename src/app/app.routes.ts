import { Routes } from '@angular/router';
import { LANGS } from './content/text';
import { homeUrl, projectUrl } from './core/language';
import { Home } from './pages/home/home';

const project = () => import('./pages/project/project').then((m) => m.ProjectPage);
const notFound = () => import('./pages/not-found').then((m) => m.NotFound);

/** Une adresse de route s'écrit sans la barre du début. */
export const route = (url: string) => url.slice(1);

export const routes: Routes = [
  ...LANGS.flatMap((lang) => [
    { path: route(homeUrl(lang)), component: Home },
    { path: route(projectUrl(lang, ':slug')), loadComponent: project },
  ]),
  { path: '404', loadComponent: notFound },
  { path: '**', loadComponent: notFound },
];
