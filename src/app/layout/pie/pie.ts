import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Icono } from '../../shared/icono/icono';

@Component({
  selector: 'app-pie',
  imports: [Icono],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <footer class="pie-sitio">
      <div class="pie-cols">
        <div class="pie-logo"><img src="saf/img/congreso.svg" alt="Congreso del Estado de México" width="150" height="56"></div>
        <p class="pie-dir">
          <strong>Secretaría de Administración y Finanzas</strong>Av. Independencia No. 102, Col. Centro, C.P. 50000<br>
          Toluca de Lerdo, Estado de México<br>Conmutador (722) 279-6400<br>&copy; 2021
        </p>
        <nav class="pie-redes" aria-label="Redes sociales">
          <span>Síguenos en redes sociales:</span>
          <a href="https://www.facebook.com/SAF-del-Poder-Legislativo-del-Estado-de-M%C3%A9xico-676828232734847" target="_blank" rel="noopener" aria-label="Facebook (se abre en pestaña nueva)"><app-icono nombre="facebook" /></a>
          <a href="https://twitter.com/RedesSaf" target="_blank" rel="noopener" aria-label="Twitter (se abre en pestaña nueva)"><app-icono nombre="x" /></a>
        </nav>
      </div>
    </footer>
  `,
})
export class Pie {}
