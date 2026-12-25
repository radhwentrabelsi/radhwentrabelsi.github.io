import { ApplicationConfig, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering, RenderMode, ServerRoute, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { route } from './app.routes';
import { PROJECTS } from './content/projects';
import { LANGS } from './content/text';
import { projectUrl } from './core/language';

const slugs = async () => PROJECTS.map((p) => ({ slug: p.slug }));

const serverRoutes: ServerRoute[] = [
  ...LANGS.map((lang): ServerRoute => ({
    path: route(projectUrl(lang, ':slug')),
    renderMode: RenderMode.Prerender,
    getPrerenderParams: slugs,
  })),
  { path: '**', renderMode: RenderMode.Prerender },
];

const server: ApplicationConfig = {
  providers: [provideServerRendering(withRoutes(serverRoutes))],
};

export const serverConfig = mergeApplicationConfig(appConfig, server);
