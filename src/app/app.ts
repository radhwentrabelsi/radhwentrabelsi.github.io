import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './layout/footer';
import { Header } from './layout/header';
import { PictureViewer } from './layout/picture-viewer';
import { Sky } from './layout/sky';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sky, Header, Footer, PictureViewer],
  template: `
    <app-sky />
    <app-header />
    <main id="main"><router-outlet /></main>
    <app-footer />
    <app-picture-viewer />
  `,
})
export class App {
  constructor() {
    // Laisse la place de l'en-tête fixe quand un lien mène à une section.
    inject(ViewportScroller).setOffset([0, 84]);
  }
}
