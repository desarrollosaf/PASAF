import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AVISOS_PRIVACIDAD } from '../../../core/data/avisos-privacidad';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Avisos de Privacidad (antes: a_priv.html). El contenido está en core/data/avisos-privacidad.ts. */
@Component({
  selector: 'app-privacidad',
  imports: [PaginaInterior],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `<app-pagina-interior titulo="Avisos de Privacidad" [bloques]="bloques" />`,
})
export class Privacidad {
  protected readonly bloques = AVISOS_PRIVACIDAD;
}
