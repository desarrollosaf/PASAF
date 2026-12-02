import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CUMPLIMIENTO_TITULO_QUINTO } from '../../../core/data/cumplimiento-titulo-quinto';
import { Fichas } from '../../../shared/fichas/fichas';
import { REGRESO_TRANSPARENCIA_FINANCIERA } from '../../../core/data/transparencia-financiera';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Cumplimiento al Título Quinto (antes: vista Laravel route('tituloQ')). Datos en core/data/cumplimiento-titulo-quinto.ts. */
@Component({
  selector: 'app-cumplimiento-quinto',
  imports: [PaginaInterior, Fichas],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Cumplimiento al Título Quinto" seccion="Transparencia Financiera" [regreso]="regreso">
      <app-fichas prefijo="tq" etiqueta="Cumplimiento al Título Quinto por año" [pestanas]="pestanas" />
    </app-pagina-interior>
  `,
})
export class CumplimientoQuinto {
  protected readonly pestanas = CUMPLIMIENTO_TITULO_QUINTO;
  protected readonly regreso = REGRESO_TRANSPARENCIA_FINANCIERA;
}
