import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './layout/footer';
import { Header } from './layout/header';
import { PictureViewer } from './layout/picture-viewer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, PictureViewer],
  template: `
    <app-header />
    <main id="main"><router-outlet /></main>
    <app-footer />
    <app-picture-viewer />
  `,
})
export class App {
  constructor() {
    // Laisse la place de l'en-tête fixe quand un lien mène à une section.
    inject(ViewportScroller).setOffset([0, 100]);
  }
}
