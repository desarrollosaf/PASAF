import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CUMPLIMIENTO_TITULO_CUARTO } from '../../../core/data/cumplimiento-titulo-cuarto';
import { FichasAnidadas } from '../../../shared/fichas-anidadas/fichas-anidadas';
import { REGRESO_TRANSPARENCIA_FINANCIERA } from '../../../core/data/transparencia-financiera';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Cumplimiento al Título Cuarto (antes: vista Laravel route('tituloC')). Datos en core/data/cumplimiento-titulo-cuarto.ts. */
@Component({
  selector: 'app-cumplimiento-cuarto',
  imports: [PaginaInterior, FichasAnidadas],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Cumplimiento al Título Cuarto" seccion="Transparencia Financiera" [regreso]="regreso">
      <app-fichas-anidadas prefijo="tc" etiqueta="Años" etiquetaSub="Trimestres de" [pestanas]="pestanas" />
    </app-pagina-interior>
  `,
})
export class CumplimientoCuarto {
  protected readonly pestanas = CUMPLIMIENTO_TITULO_CUARTO;
  protected readonly regreso = REGRESO_TRANSPARENCIA_FINANCIERA;
}
