import { ChangeDetectionStrategy, Component } from '@angular/core';
import { OTRAS_OBLIGACIONES } from '../../../core/data/otras-obligaciones';
import { FichasAnidadas } from '../../../shared/fichas-anidadas/fichas-anidadas';
import { REGRESO_TRANSPARENCIA_FINANCIERA } from '../../../core/data/transparencia-financiera';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Otras obligaciones (antes: vista Laravel route('obligaciones')). Datos en core/data/otras-obligaciones.ts. */
@Component({
  selector: 'app-otras-obligaciones',
  imports: [PaginaInterior, FichasAnidadas],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Otras obligaciones" seccion="Transparencia Financiera" [regreso]="regreso">
      <app-fichas-anidadas prefijo="oo" etiqueta="Años" etiquetaSub="Trimestres de" [pestanas]="pestanas" />
    </app-pagina-interior>
  `,
})
export class OtrasObligaciones {
  protected readonly pestanas = OTRAS_OBLIGACIONES;
  protected readonly regreso = REGRESO_TRANSPARENCIA_FINANCIERA;
}
