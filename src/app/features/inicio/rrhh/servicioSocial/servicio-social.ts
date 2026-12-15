import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { REGRESO_GESTION_RRHH } from '../../../../core/data/gestion-rrhh';
import {
  SERVICIO_SOCIAL_DIRECTORIO,
  SERVICIO_SOCIAL_FORMATO,
  SERVICIO_SOCIAL_LINEAMIENTOS,
  SERVICIO_SOCIAL_TITULO,
} from '../../../../core/data/servicio-social';
import { Icono } from '../../../../shared/icono/icono';
import { PaginaInterior } from '../../../../shared/pagina-interior/pagina-interior';

/** Servicio Social: requisitos y formato de solicitud (subpágina de Dirección de Administración y Desarrollo de Personal). */
@Component({
  selector: 'app-servicio-social',
  imports: [PaginaInterior, RouterLink, Icono],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior [titulo]="titulo" seccion="Dirección de Administración y Desarrollo de Personal" [regreso]="regreso">
      <p>
        Para realizar tu servicio social en el Poder Legislativo del Estado de México (en Toluca o sus áreas
        correspondientes), debes cumplir con los lineamientos generales de servicio social en el Estado de México y
        los requisitos internos de la institución receptora.
      </p>
      <p>
        Puedes revisar los lineamientos estatales en
        <a [href]="lineamientos.url" target="_blank" rel="noopener">{{ lineamientos.texto }}<span class="vh"> (se abre en pestaña nueva)</span></a>
        y los datos de contacto institucionales en el
        <a [routerLink]="directorio.ruta">{{ directorio.texto }}</a>.
      </p>
      <p>
        <a class="btn lleno" [href]="formato.url" [attr.download]="formato.archivo">
          <app-icono nombre="documento" />{{ formato.texto }}
        </a>
      </p>
    </app-pagina-interior>
  `,
})
export class ServicioSocial {
  protected readonly titulo = SERVICIO_SOCIAL_TITULO;
  protected readonly regreso = REGRESO_GESTION_RRHH;
  protected readonly lineamientos = SERVICIO_SOCIAL_LINEAMIENTOS;
  protected readonly directorio = SERVICIO_SOCIAL_DIRECTORIO;
  protected readonly formato = SERVICIO_SOCIAL_FORMATO;
}
