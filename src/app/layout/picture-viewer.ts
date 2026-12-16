import { Component, ElementRef, effect, inject, viewChild } from '@angular/core';
import { Language } from '../core/language';
import { Viewer } from '../core/viewer';

/** Fenêtre plein écran : Échap ou un clic à côté ferme, les flèches changent d'image. */
@Component({
  selector: 'app-picture-viewer',
  styleUrl: './picture-viewer.css',
  template: `
    <dialog
      #dialog
      [attr.aria-label]="viewer.current()?.caption?.[language.current()]"
      (close)="viewer.close()"
      (click)="closeOutside($event)"
      (keydown.arrowright)="viewer.move(1)"
      (keydown.arrowleft)="viewer.move(-1)"
    >
      @if (viewer.current(); as picture) {
        <div class="bar">
          <p>{{ picture.caption[language.current()] }}</p>
          @if (viewer.pictures().length > 1) {
            <button type="button" (click)="viewer.move(-1)">{{ ui().viewer.previous }}</button>
            <button type="button" (click)="viewer.move(1)">{{ ui().viewer.next }}</button>
          }
          <button type="button" class="close" (click)="dialog.close()">
            {{ ui().viewer.close }}
          </button>
        </div>
        <div class="stage">
          <img
            [src]="picture.src"
            [width]="picture.width"
            [height]="picture.height"
            [alt]="picture.caption[language.current()]"
          />
        </div>
      }
    </dialog>
  `,
})
export class PictureViewer {
  protected readonly viewer = inject(Viewer);
  protected readonly language = inject(Language);
  protected readonly ui = this.language.ui;
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const dialog = this.dialog().nativeElement;
      // showModal garde le clavier dans la fenêtre et rend le focus à la fermeture.
      if (this.viewer.current() && !dialog.open) dialog.showModal();
    });
  }

  protected closeOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (target.matches('dialog, .stage')) this.dialog().nativeElement.close();
  }
}
