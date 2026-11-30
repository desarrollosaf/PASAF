import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TRANSPARENCIA_DETALLE } from '../../../../core/data/transparencia-detalle';
import { PaginaInterior } from '../../../../shared/pagina-interior/pagina-interior';

/** Verificación Virtual INFOEM: recursos de revisión (antes: trans_rev.html). Se llega desde Transparencia. */
@Component({
  selector: 'app-transparencia-detalle',
  imports: [PaginaInterior],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `<app-pagina-interior titulo="Transparencia (SAF)" [bloques]="bloques" />`,
})
export class TransparenciaDetalle {
  protected readonly bloques = TRANSPARENCIA_DETALLE;
}
