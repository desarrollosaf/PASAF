import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ACCESOS_FRECUENTES, ACCESOS_INSTITUCIONALES, SERVICIOS } from '../../core/data/accesos';
import { AVISOS } from '../../core/data/avisos';
import { Icono } from '../../shared/icono/icono';
import { Avisos } from './avisos/avisos';
import { Buscador } from './buscador/buscador';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, NgTemplateOutlet, Buscador, Avisos, Icono],
  templateUrl: './inicio.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
})
export class Inicio {
  protected readonly frecuentes = ACCESOS_FRECUENTES;
  protected readonly avisos = AVISOS;
  protected readonly servicios = SERVICIOS;
  protected readonly institucionales = ACCESOS_INSTITUCIONALES;
}
