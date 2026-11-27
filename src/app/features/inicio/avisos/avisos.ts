import {
  ChangeDetectionStrategy, Component, DestroyRef, ElementRef, Injector,
  afterNextRender, inject, input, signal, viewChild, viewChildren,
} from '@angular/core';
import { TemaAvisos } from '../../../core/models/portal';
import { Icono } from '../../../shared/icono/icono';

/**
 * Avisos: pestañas por tema + aviso destacado que cambia solo, con pausa e índice de títulos.
 * No avanza si el cursor o el foco están encima, si la sección está fuera de pantalla,
 * si la pestaña del navegador está oculta o si el sistema pide reducir movimiento.
 */
@Component({
  selector: 'app-avisos',
  imports: [Icono],
  templateUrl: './avisos.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
})
export class Avisos {
  readonly temas = input.required<TemaAvisos[]>();
  /** Milisegundos que cada aviso permanece en pantalla */
  readonly espera = input(7000);

  protected readonly reducir = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  protected readonly grupo = signal(0);
  protected readonly actual = signal(0);
  protected readonly enPausa = signal(this.reducir);

  private readonly raiz = viewChild.required<ElementRef<HTMLElement>>('raiz');
  private readonly pestanas = viewChildren<ElementRef<HTMLButtonElement>>('pestana');
  private readonly injector = inject(Injector);

  private reloj?: ReturnType<typeof setTimeout>;
  private encima = false;
  private enPantalla = true;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const raiz = this.raiz().nativeElement;
      const observador = new IntersectionObserver(
        ([e]) => { this.enPantalla = e.isIntersecting; this.programar(); },
        { threshold: 0.25 },
      );
      observador.observe(raiz);
      const alCambiarVisibilidad = () => this.programar();
      document.addEventListener('visibilitychange', alCambiarVisibilidad);
      destroyRef.onDestroy(() => {
        observador.disconnect();
        document.removeEventListener('visibilitychange', alCambiarVisibilidad);
        clearTimeout(this.reloj);
      });
      this.programar();
    });
  }

  /* ----- Pestañas ----- */
  protected elegir(g: number, conFoco = false): void {
    this.grupo.set(g);
    this.actual.set(0);
    if (conFoco) this.pestanas()[g]?.nativeElement.focus();
    this.programar();
  }

  protected teclaEnPestana(evento: KeyboardEvent, i: number): void {
    const n = this.temas().length;
    const d = evento.key === 'ArrowRight' ? 1 : evento.key === 'ArrowLeft' ? -1 : 0;
    if (evento.key === 'Home') { evento.preventDefault(); this.elegir(0, true); }
    else if (evento.key === 'End') { evento.preventDefault(); this.elegir(n - 1, true); }
    else if (d) { evento.preventDefault(); this.elegir((i + d + n) % n, true); }
  }

  /* ----- Aviso en pantalla ----- */
  protected mostrar(n: number, conFoco = false): void {
    const total = this.temas()[this.grupo()].avisos.length;
    this.actual.set((n + total) % total);
    if (conFoco) {
      afterNextRender(() => {
        this.raiz().nativeElement.querySelector<HTMLElement>('.av-panel:not([hidden]) .av-lamina:not([hidden]) .av-liga')
          ?.focus({ preventScroll: true });
      }, { injector: this.injector });
    }
    this.programar();
  }

  protected alternarPausa(): void {
    this.enPausa.update((p) => !p);
    this.programar();
  }

  protected entrar(): void { this.encima = true; this.programar(); }
  protected salir(): void { this.encima = false; this.programar(); }

  /** Programa el siguiente cambio y reinicia la barra de avance. */
  private programar(): void {
    clearTimeout(this.reloj);
    const raiz = this.raiz().nativeElement;
    raiz.classList.remove('avanzando');
    const total = this.temas()[this.grupo()].avisos.length;
    if (this.enPausa() || this.encima || !this.enPantalla || document.hidden || total < 2) return;
    void raiz.offsetWidth; // fuerza el reinicio de la animación de la barra
    raiz.classList.add('avanzando');
    this.reloj = setTimeout(() => this.mostrar(this.actual() + 1), this.espera());
  }
}
