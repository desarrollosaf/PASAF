import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TRANSPARENCIA } from '../../../core/data/transparencia';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Numeralia en Transparencia (antes: trans.html). El contenido está en core/data/transparencia.ts. */
@Component({
  selector: 'app-transparencia',
  imports: [PaginaInterior],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `<app-pagina-interior titulo="Numeralia en Transparencia (SAF)" [bloques]="bloques" />`,
})
export class Transparencia {
  protected readonly bloques = TRANSPARENCIA;
}
