import { ChangeDetectionStrategy, Component } from '@angular/core';
import { INDICADORES } from '../../../core/data/indicadores';
import { Fichas } from '../../../shared/fichas/fichas';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Indicadores y MIR (antes: indicadores.html). */
@Component({
  selector: 'app-indicadores',
  imports: [PaginaInterior, Fichas],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Indicadores">
      <app-fichas prefijo="t1" etiqueta="Indicadores" [pestanas]="pestanas" />
    </app-pagina-interior>
  `,
})
export class Indicadores {
  protected readonly pestanas = INDICADORES;
}
