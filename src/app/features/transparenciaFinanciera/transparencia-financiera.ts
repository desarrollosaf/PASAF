import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TRANSPARENCIA_FINANCIERA } from '../../core/data/transparencia-financiera';
import { Icono } from '../../shared/icono/icono';
import { PaginaInterior } from '../../shared/pagina-interior/pagina-interior';

/** Transparencia Financiera (antes: vista Laravel /transparenciafinanciera). Tarjetas en core/data/transparencia-financiera.ts. */
@Component({
  selector: 'app-transparencia-financiera',
  imports: [PaginaInterior, RouterLink, NgTemplateOutlet, Icono],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  // Las 4 tarjetas van centradas (portal.css usa 5 columnas fijas en .sv-sistemas)
  styles: `
    .sv-sistemas { grid-template-columns: repeat(4, minmax(0, 220px)); justify-content: center; }
    @media (max-width: 1100px) { .sv-sistemas { grid-template-columns: repeat(2, minmax(0, 260px)); } }
    @media (max-width: 359px) { .sv-sistemas { grid-template-columns: minmax(0, 1fr); } }
  `,
  template: `
    <app-pagina-interior titulo="Transparencia Financiera">
      <ul class="sv-sistemas">
        @for (t of tarjetas; track t.titulo) {
          <li>
            @if (t.ruta) {
              <a class="sv-sistema" [routerLink]="t.ruta">
                <ng-container *ngTemplateOutlet="tarjeta; context: { $implicit: t }" />
              </a>
            } @else {
              <a class="sv-sistema" [href]="t.url" [attr.target]="t.externo ? '_blank' : null" [attr.rel]="t.externo ? 'noopener' : null">
                <ng-container *ngTemplateOutlet="tarjeta; context: { $implicit: t }" />
              </a>
            }
          </li>
        }
      </ul>
    </app-pagina-interior>

    <ng-template #tarjeta let-t>
      <span class="sv-ico"><app-icono [nombre]="t.icono" /></span>
      <strong>{{ t.titulo }}</strong>
      @if (t.externo) {
        <app-icono nombre="externo" clase="ext" /><span class="vh"> (se abre en pestaña nueva)</span>
      }
    </ng-template>
  `,
})
export class TransparenciaFinanciera {
  protected readonly tarjetas = TRANSPARENCIA_FINANCIERA;
}
