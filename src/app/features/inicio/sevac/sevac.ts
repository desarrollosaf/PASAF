import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SEVAC } from '../../../core/data/sevac';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** SEvAC y Auditorías Externas (antes: sevac.html). El contenido está en core/data/sevac.ts. */
@Component({
  selector: 'app-sevac',
  imports: [PaginaInterior],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `<app-pagina-interior titulo="Sistema de Evaluaciones para la Armonización Contable (SEvAC)" [bloques]="bloques" />`,
})
export class Sevac {
  protected readonly bloques = SEVAC;
}
