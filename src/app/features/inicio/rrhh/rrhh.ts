import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GESTION_RRHH_AREAS, GESTION_RRHH_ENTRADA, GESTION_RRHH_TITULO } from '../../../core/data/gestion-rrhh';
import { Icono } from '../../../shared/icono/icono';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Gestión RR.HH.: Dirección de Administración y Desarrollo de Personal (antes: SIPDP.html). */
@Component({
  selector: 'app-rrhh',
  imports: [PaginaInterior, RouterLink, NgTemplateOutlet, Icono],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior [titulo]="titulo">
      <p>{{ entrada }}</p>

      <!-- Áreas y sistemas de la Dirección (mismo estilo que «Servicios y sistemas» de la página principal) -->
      <ul class="sv-sistemas sv-areas" aria-label="Áreas y sistemas de la Dirección">
        @for (a of areas; track a.titulo) {
          <li>
            @if (a.ruta) {
              <a class="sv-sistema" [routerLink]="a.ruta">
                <ng-container *ngTemplateOutlet="tarjeta; context: { $implicit: a }" />
              </a>
            } @else {
              <a class="sv-sistema" [href]="a.url" [attr.target]="a.externo ? '_blank' : null" [attr.rel]="a.externo ? 'noopener' : null">
                <ng-container *ngTemplateOutlet="tarjeta; context: { $implicit: a }" />
              </a>
            }
          </li>
        }
      </ul>
    </app-pagina-interior>

    <ng-template #tarjeta let-a>
      <span class="sv-ico"><app-icono [nombre]="a.icono" /></span>
      <strong>{{ a.titulo }}</strong>
      @if (a.externo) {
        <app-icono nombre="externo" clase="ext" /><span class="vh"> (se abre en pestaña nueva)</span>
      }
    </ng-template>
  `,
})
export class Rrhh {
  protected readonly titulo = GESTION_RRHH_TITULO;
  protected readonly entrada = GESTION_RRHH_ENTRADA;
  protected readonly areas = GESTION_RRHH_AREAS;
}
