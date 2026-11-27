import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Se muestra para las páginas del portal que todavía no se migran a Angular. */
@Component({
  selector: 'app-pendiente',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <section class="seccion" aria-labelledby="pendiente-titulo">
      <div class="max centro">
        <h1 class="titulo" id="pendiente-titulo">Sección en preparación</h1>
        <p class="bajada">Esta página todavía no está disponible en la nueva versión del portal.</p>
        <p><a routerLink="/">Volver al inicio</a></p>
      </div>
    </section>
  `,
})
export class Pendiente {}
