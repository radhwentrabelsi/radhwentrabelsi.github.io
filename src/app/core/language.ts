import { DOCUMENT, Injectable, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { UI } from '../content/ui';

export type Lang = 'en' | 'fr';

/** Un texte écrit dans les deux langues. */
export type Text = Record<Lang, string>;

export const SITE_URL = 'https://radhwentrabelsi.github.io';

/** La langue vient de l'adresse : / en anglais, /fr en français. */
@Injectable({ providedIn: 'root' })
export class Language {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  private readonly url = signal(this.path(this.router.url));

  readonly current = computed<Lang>(() => (/^\/fr(\/|$)/.test(this.url()) ? 'fr' : 'en'));
  readonly ui = computed(() => UI[this.current()]);
  readonly home = computed(() => (this.current() === 'fr' ? '/fr' : '/'));
  readonly isHome = computed(() => this.url() === this.home());

  /** La même page dans l'autre langue. */
  readonly otherUrl = computed(() => translateUrl(this.url()));

  constructor() {
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe((e) => this.url.set(this.path(e.urlAfterRedirects)));

    effect(() => (this.document.documentElement.lang = this.current()));
  }

  projectUrl(slug: string): string {
    return this.current() === 'fr' ? `/fr/projets/${slug}` : `/projects/${slug}`;
  }

  /** Titre et description de la page, pour les moteurs de recherche et les aperçus de lien. */
  describe(title: string, description: string): void {
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: SITE_URL + this.url() });
  }

  private path(url: string): string {
    return url.split(/[?#]/)[0].replace(/(.)\/$/, '$1') || '/';
  }
}

export function translateUrl(url: string): string {
  if (url === '/fr') return '/';
  if (url.startsWith('/fr/projets/')) return url.replace('/fr/projets/', '/projects/');
  if (url.startsWith('/projects/')) return url.replace('/projects/', '/fr/projets/');
  return '/fr';
}
