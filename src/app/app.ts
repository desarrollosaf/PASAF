import { Component, ElementRef, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Encabezado } from './layout/encabezado/encabezado';
import { Pie } from './layout/pie/pie';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Encabezado, Pie],
  templateUrl: './app.html',
})
export class App {
  private readonly contenido = viewChild.required<ElementRef<HTMLElement>>('contenido');

  /* Enlace «Saltar al contenido»: lleva el foco al <main> sin recargar la página */
  protected saltarAlContenido(evento: Event): void {
    evento.preventDefault();
    this.contenido().nativeElement.focus();
  }
}
