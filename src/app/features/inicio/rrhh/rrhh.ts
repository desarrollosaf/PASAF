import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GESTION_RRHH_ENTRADA, GESTION_RRHH_SISTEMAS, GESTION_RRHH_TITULO } from '../../../core/data/gestion-rrhh';
import { DocumentoRenglon } from '../../../shared/documento/documento';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Gestión RR.HH.: Dirección de Administración y Desarrollo de Personal (antes: SIPDP.html). */
@Component({
  selector: 'app-rrhh',
  imports: [PaginaInterior, DocumentoRenglon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior [titulo]="titulo">
      <p>{{ entrada }}</p>
      <ul class="docs">
        @for (d of sistemas; track $index) {
          <li class="doc" [appDocumento]="d"></li>
        }
      </ul>
    </app-pagina-interior>
  `,
})
export class Rrhh {
  protected readonly titulo = GESTION_RRHH_TITULO;
  protected readonly entrada = GESTION_RRHH_ENTRADA;
  protected readonly sistemas = GESTION_RRHH_SISTEMAS;
}
