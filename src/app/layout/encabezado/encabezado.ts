import { ChangeDetectionStrategy, Component, ElementRef, HostListener, computed, inject, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NgTemplateOutlet } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';
import { ACERCA_DE, SECCIONES } from '../../core/data/menu';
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
  readonly acercaDe = ACERCA_DE;
  readonly secciones = SECCIONES;

  protected readonly desplazado = signal(false);
  protected readonly submenuAbierto = signal(false);

  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd), map(() => this.router.url)),
    { initialValue: this.router.url },
  );
  /** La ruta actual (o una de sus hijas) pide ocultar el menú con `data: { sinMenu: true }` */
  protected readonly sinMenu = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => {
        let r = this.router.routerState.snapshot.root;
        while (r.firstChild) r = r.firstChild;
        return !!r.data['sinMenu'];
      }),
    ),
    { initialValue: false },
  );
  /** «Acerca de la Secretaría» se marca cuando la página actual es una de sus subpáginas */
  protected readonly enAcercaDe = computed(() => this.acercaDe.some((e) => e.ruta && this.url().startsWith(e.ruta)));
  /** En el cajón, «Acerca de la Secretaría» aparece desplegado en la portada y en sus propias páginas (como en el portal anterior) */
  protected readonly acercaDeDesplegado = computed(() => this.enAcercaDe() || this.url().split(/[?#]/)[0] === '/');

  private readonly botonSubmenu = viewChild<ElementRef<HTMLButtonElement>>('botonSubmenu');
  private readonly itemSubmenu = viewChild<ElementRef<HTMLLIElement>>('itemSubmenu');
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

  protected cerrarSubmenu(): void {
    this.submenuAbierto.set(false);
  }

  protected escapeEnSubmenu(): void {
    if (this.submenuAbierto()) {
      this.submenuAbierto.set(false);
      this.botonSubmenu()?.nativeElement.focus();
    }
  }

  /* Se cierra al hacer clic o mover el foco fuera del submenú */
  @HostListener('document:click', ['$event.target'])
  @HostListener('document:focusin', ['$event.target'])
  protected fueraDelSubmenu(destino: EventTarget | null): void {
    const item = this.itemSubmenu();
    if (item && !item.nativeElement.contains(destino as Node)) this.submenuAbierto.set(false);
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
