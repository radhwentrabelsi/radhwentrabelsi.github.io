import { Component, ViewEncapsulation, input } from '@angular/core';
import { ApprovalFigure } from './approval';
import { DeadlinesFigure } from './deadlines';
import { ForecastFigure } from './forecast';
import { InvoiceFigure } from './invoice';
import { LevelsFigure } from './levels';
import { RolesFigure } from './roles';
import { RulesFigure } from './rules';
import { ServicesFigure } from './services';
import { TwinFigure } from './twin';

/** La planète d'un projet, avec son fonctionnement animé à la surface, à partir de vraies données. */
@Component({
  selector: 'app-figure',
  imports: [
    ApprovalFigure,
    DeadlinesFigure,
    ForecastFigure,
    InvoiceFigure,
    LevelsFigure,
    RolesFigure,
    RulesFigure,
    ServicesFigure,
    TwinFigure,
  ],
  styleUrl: './figure.css',
  // Les neuf schémas partagent cette feuille de style.
  encapsulation: ViewEncapsulation.None,
  template: `
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <circle class="crater" cx="58" cy="146" r="16" />
      <circle class="crater" cx="122" cy="350" r="13" />
      <circle class="crater" cx="306" cy="52" r="12" />
      <path class="shade" d="M341 59A200 200 0 0 1 59 341A206 206 0 0 0 341 59Z" />
    </svg>
    @switch (slug()) {
      @case ('medtwin') {
        <app-twin-figure />
      }
      @case ('zero-fuite') {
        <app-forecast-figure />
      }
      @case ('medibook') {
        <app-services-figure />
      }
      @case ('data-transformer') {
        <app-rules-figure />
      }
      @case ('edumanager') {
        <app-roles-figure />
      }
      @case ('vulntrack') {
        <app-deadlines-figure />
      }
      @case ('skillup') {
        <app-levels-figure />
      }
      @case ('techshop') {
        <app-invoice-figure />
      }
      @case ('iit-clubs') {
        <app-approval-figure />
      }
    }
  `,
})
export class Figure {
  readonly slug = input.required<string>();
}
