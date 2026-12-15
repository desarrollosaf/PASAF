import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  DEPARTAMENTO_PERSONAL_ENTRADA,
  DEPARTAMENTO_PERSONAL_SISTEMAS,
  DEPARTAMENTO_PERSONAL_TITULO,
  REGRESO_GESTION_RRHH,
} from '../../../../core/data/gestion-rrhh';
import { DocumentoRenglon } from '../../../../shared/documento/documento';
import { PaginaInterior } from '../../../../shared/pagina-interior/pagina-interior';

/** Departamento de Personal: sistemas de información (subpágina de Dirección de Administración y Desarrollo de Personal). */
@Component({
  selector: 'app-departamento-personal',
  imports: [PaginaInterior, DocumentoRenglon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior [titulo]="titulo" seccion="Dirección de Administración y Desarrollo de Personal" [regreso]="regreso">
      <p>{{ entrada }}</p>
      <ul class="docs">
        @for (d of sistemas; track $index) {
          <li class="doc" [appDocumento]="d"></li>
        }
      </ul>
    </app-pagina-interior>
  `,
})
export class DepartamentoPersonal {
  protected readonly titulo = DEPARTAMENTO_PERSONAL_TITULO;
  protected readonly entrada = DEPARTAMENTO_PERSONAL_ENTRADA;
  protected readonly sistemas = DEPARTAMENTO_PERSONAL_SISTEMAS;
  protected readonly regreso = REGRESO_GESTION_RRHH;
}
