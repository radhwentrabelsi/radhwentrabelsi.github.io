import { DOCUMENT, Injectable, computed, effect, inject, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { LANGS, Lang } from '../content/text';
import { UI } from '../content/ui';

export const SITE_URL = 'https://radhwentrabelsi.github.io';

/** Le mot « projets » de l'adresse, dans chaque langue. */
const PROJECTS_PATH: Record<Lang, string> = {
  en: 'projects',
  fr: 'projets',
  it: 'progetti',
  de: 'projekte',
  es: 'proyectos',
};

/** L'anglais est à la racine, les autres langues sous /fr, /it, /de et /es. */
export const homeUrl = (lang: Lang) => (lang === 'en' ? '/' : `/${lang}`);

export const projectUrl = (lang: Lang, slug: string) =>
  `${lang === 'en' ? '' : `/${lang}`}/${PROJECTS_PATH[lang]}/${slug}`;

/** Lit une adresse : sa langue et, sur la page d'un projet, son slug. */
export function readUrl(url: string): { lang: Lang; slug?: string } {
  const [first, ...rest] = url.split('/').filter(Boolean);
  const lang = LANGS.find((l) => l === first) ?? 'en';
  const [folder, slug] = lang === 'en' ? [first, ...rest] : rest;
  return folder === PROJECTS_PATH[lang] && slug ? { lang, slug } : { lang };
}

/** La même page dans une autre langue. */
export function translateUrl(url: string, lang: Lang): string {
  const { slug } = readUrl(url);
  return slug ? projectUrl(lang, slug) : homeUrl(lang);
}

/** La langue vient de l'adresse : chacune a ses propres pages, faciles à partager. */
@Injectable({ providedIn: 'root' })
export class Language {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  private readonly url = signal(this.path(this.router.url));
  private readonly page = computed(() => readUrl(this.url()));

  readonly current = computed(() => this.page().lang);
  readonly ui = computed(() => UI[this.current()]);
  readonly home = computed(() => homeUrl(this.current()));
  readonly isHome = computed(() => this.url() === this.home());
  readonly isProject = computed(() => !!this.page().slug);

  /** La page affichée, dans les cinq langues. */
  readonly versions = computed(() =>
    LANGS.map((lang) => ({ lang, name: UI[lang].name, url: translateUrl(this.url(), lang) })),
  );

  constructor() {
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe((e) => this.url.set(this.path(e.urlAfterRedirects)));

    effect(() => (this.document.documentElement.lang = this.current()));
  }

  projectUrl(slug: string): string {
    return projectUrl(this.current(), slug);
  }

  /** Titre, description et versions de la page, pour les moteurs de recherche et les aperçus de lien. */
  describe(title: string, description: string): void {
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: this.absolute(this.url()) });
    this.meta.updateTag({ property: 'og:locale', content: this.current() });
    this.document.querySelectorAll('link[data-seo]').forEach((link) => link.remove());
    this.link('canonical', this.url());
    for (const { lang, url } of this.versions()) this.link('alternate', url, lang);
    this.link('alternate', translateUrl(this.url(), 'en'), 'x-default');
  }

  private link(rel: string, url: string, hreflang?: string): void {
    const link = this.document.createElement('link');
    link.setAttribute('rel', rel);
    if (hreflang) link.setAttribute('hreflang', hreflang);
    link.setAttribute('href', this.absolute(url));
    link.setAttribute('data-seo', '');
    this.document.head.appendChild(link);
  }

  /** GitHub Pages sert chaque page avec une barre finale. */
  private absolute(url: string): string {
    return SITE_URL + url.replace(/([^/])$/, '$1/');
  }

  private path(url: string): string {
    return url.split(/[?#]/)[0].replace(/(.)\/$/, '$1') || '/';
  }
}
