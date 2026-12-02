import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TRANSPARENCIA_LEY_DISCIPLINA_FINANCIERA } from '../../../core/data/transparencia-ley-disciplina-financiera';
import { FichasAnidadas } from '../../../shared/fichas-anidadas/fichas-anidadas';
import { REGRESO_TRANSPARENCIA_FINANCIERA } from '../../../core/data/transparencia-financiera';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Ley de Disciplina Financiera (antes: vista Laravel route('disciplina')). Datos en core/data/transparencia-ley-disciplina-financiera.ts. */
@Component({
  selector: 'app-transparencia-ley',
  imports: [PaginaInterior, FichasAnidadas],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Ley de Disciplina Financiera" seccion="Transparencia Financiera" [regreso]="regreso">
      <app-fichas-anidadas prefijo="tl" etiqueta="Años" etiquetaSub="Trimestres de" [pestanas]="pestanas" />
    </app-pagina-interior>
  `,
})
export class TransparenciaLey {
  protected readonly pestanas = TRANSPARENCIA_LEY_DISCIPLINA_FINANCIERA;
  protected readonly regreso = REGRESO_TRANSPARENCIA_FINANCIERA;
}
