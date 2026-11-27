import { ChangeDetectionStrategy, Component, ElementRef, HostListener, signal, viewChild } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Enlace } from '../../core/models/portal';
import { Icono } from '../../shared/icono/icono';

@Component({
  selector: 'app-encabezado',
  imports: [RouterLink, RouterLinkActive, NgTemplateOutlet, Icono],
  templateUrl: './encabezado.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // display: contents para que el encabezado «sticky» se pegue respecto a toda la página
  host: { style: 'display: contents' },
})
export class Encabezado {
  readonly acercaDe: Enlace[] = [
    { texto: 'Antecedentes', url: 'antecedentes.html' },
    { texto: 'Filosofía', url: 'filosofia.html' },
    { texto: 'Funciones', url: 'funciones.html' },
    { texto: 'Directorio', url: 'directorio.html' },
  ];
  readonly secciones: Enlace[] = [
    { texto: 'Unidades administrativas', url: 'u_admin.html' },
    { texto: 'Marco Jurídico', url: 'm_juridico.html' },
    { texto: 'Intranet', url: 'https://administracionyfinanzasplem.gob.mx/intranet/login', externo: true },
  ];

  protected readonly desplazado = signal(false);
  protected readonly submenuAbierto = signal(false);

  private readonly botonSubmenu = viewChild.required<ElementRef<HTMLButtonElement>>('botonSubmenu');
  private readonly itemSubmenu = viewChild.required<ElementRef<HTMLLIElement>>('itemSubmenu');
  private readonly cajon = viewChild.required<ElementRef<HTMLDialogElement>>('cajon');

  /* Separador del encabezado al desplazarse */
  @HostListener('window:scroll')
  protected alDesplazar(): void {
    this.desplazado.set(window.scrollY > 8);
  }

  /* ----- Submenú «Acerca de la Secretaría» ----- */
  protected alternarSubmenu(): void {
    this.submenuAbierto.update((v) => !v);
  }

  protected escapeEnSubmenu(): void {
    if (this.submenuAbierto()) {
      this.submenuAbierto.set(false);
      this.botonSubmenu().nativeElement.focus();
    }
  }

  /* Se cierra al hacer clic o mover el foco fuera del submenú */
  @HostListener('document:click', ['$event.target'])
  @HostListener('document:focusin', ['$event.target'])
  protected fueraDelSubmenu(destino: EventTarget | null): void {
    if (!this.itemSubmenu().nativeElement.contains(destino as Node)) this.submenuAbierto.set(false);
  }

  /* ----- Cajón de menú para pantallas angostas ----- */
  protected abrirCajon(): void {
    this.cajon().nativeElement.showModal();
  }

  protected clicEnCajon(evento: MouseEvent): void {
    const destino = evento.target as HTMLElement;
    // Clic en el fondo, en «Cerrar» o en cualquier enlace: se cierra
    if (destino === this.cajon().nativeElement || destino.closest('[data-cerrar], a')) {
      this.cajon().nativeElement.close();
    }
  }
}
