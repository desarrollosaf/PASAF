import { ChangeDetectionStrategy, Component } from '@angular/core';
import { INFORMACION_PRESUPUESTAL } from '../../../core/data/informacion-presupuestal';
import { Fichas } from '../../../shared/fichas/fichas';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

@Component({
  selector: 'app-informe-presupuestal-contable',
  imports: [PaginaInterior, Fichas],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Información presupuestal y contable">
      <app-fichas prefijo="t1" etiqueta="Información presupuestal y contable" [pestanas]="pestanas" />
    </app-pagina-interior>
  `,
})
export class InformePresupuestalContable {
  protected readonly pestanas = INFORMACION_PRESUPUESTAL;
}
