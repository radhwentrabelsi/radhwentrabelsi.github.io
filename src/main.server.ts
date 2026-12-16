import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { serverConfig } from './app/app.config.server';

// Utilisé seulement pendant le build, pour écrire chaque page en HTML.
export default (context: BootstrapContext) => bootstrapApplication(App, serverConfig, context);
