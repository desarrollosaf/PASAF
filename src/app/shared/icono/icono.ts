import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

/**
 * Trazos internos de cada ícono (viewBox 0 0 24 24, de línea).
 * Las clases `a-*` animan el ícono del aviso en pantalla (ver portal.css, bloque 9).
 */
const ICONOS: Record<string, string> = {
  // Avisos (animados)
  'escudo-animado': '<path class="a-latido" d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z"/><path class="a-trazo" pathLength="1" d="M9.5 12l2 2 3.5-4"/>',
  'medidor': '<path d="M4 18a8 8 0 0 1 16 0"/><path class="a-aguja" d="M12 18v-6.5"/><circle cx="12" cy="18" r="1"/>',
  'altavoz': '<path d="M4 10v4h3l6 4V6l-6 4z"/><path class="a-onda" d="M16 9.5a4 4 0 0 1 0 5"/><path class="a-onda a-r1" d="M18.5 7.5a7 7 0 0 1 0 9"/>',
  'balanza-animada': '<path d="M12 4v16M8 20h8"/><g class="a-balanza"><path d="M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/></g>',
  'documento-animado': '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path class="a-trazo" pathLength="1" d="M10 12h6"/><path class="a-trazo a-r1" pathLength="1" d="M10 15h6"/><path class="a-trazo a-r2" pathLength="1" d="M10 18h4"/>',
  'personas-animadas': '<g class="a-brinca"><circle cx="8" cy="7" r="2.5"/><path d="M3.5 20v-4a4.5 4.5 0 0 1 9 0v4"/></g><g class="a-brinca a-r2"><circle cx="17" cy="11.5" r="1.8"/><path d="M14 20v-2.5a3 3 0 0 1 6 0V20"/></g>',
  'calendario-animado': '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 9h16M9 3v4m6-4v4"/><rect class="a-dia" x="6.75" y="12.5" width="2.5" height="2.5" rx=".5" fill="currentColor" stroke="none"/>',
  'pesa': '<g class="a-sube"><path d="M7 12h10"/><rect x="4" y="8" width="3" height="8" rx="1"/><rect x="17" y="8" width="3" height="8" rx="1"/><path d="M2.5 10.5v3M21.5 10.5v3"/></g>',
  'ficha-animada': '<rect x="5" y="3" width="13" height="18" rx="2"/><circle cx="11.5" cy="9.5" r="2"/><path d="M8 16c0-2 1.6-3.2 3.5-3.2S15 14 15 16"/><path class="a-ficha" d="M18 7h2"/><path class="a-ficha a-r1" d="M18 12h2"/><path class="a-ficha a-r2" d="M18 17h2"/>',
  'navegador': '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8h18"/><path class="a-cursor" d="M11 11l5.5 2-2.2 1 1.4 2.4-1 .6-1.4-2.4-1.6 1.6z"/>',
  'engrane': '<g class="a-gira"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="6.5"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></g>',

  // Servicios y sistemas
  'ticket': '<path d="M4 8a2 2 0 0 0 2-2h12a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H6a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
  'balanza': '<path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
  'bloques': '<rect x="3" y="13" width="7" height="7" rx="1"/><rect x="14" y="13" width="7" height="7" rx="1"/><path d="M12 3l4 7H8z"/>',
  'archivo': '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
  'personas': '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.3"/><path d="M16 14.2c2.9.4 5 2.8 5 5.8"/>',
  'portapapeles': '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
  'carrito': '<path d="M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.2"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
  'ojo-palomita': '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><path d="m9.5 12 2 2 3-3.5"/>',
  'maletin': '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18"/>',
  'lupa-palomita': '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5M8.5 11l2 2 3-3.5"/>',

  // Dirección de Administración y Desarrollo de Personal (áreas)
  'nomina': '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9.5v5M18 9.5v5"/>',
  'alcancia': '<path d="M5 11a7 6 0 0 1 12.5-3.5H20v4l-1.5 1A7 6 0 0 1 16 16v3h-3v-2h-3v2H7v-3.5A6 6 0 0 1 5 11z"/><path d="M10 5h3"/><circle cx="16" cy="10" r=".6" fill="currentColor"/><path d="M5 11H3"/>',
  'manos': '<path d="M12 20s-7-4.3-7-9.5A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.5C19 15.7 12 20 12 20z"/><path d="M9 12.5h2l1.5-2 1.5 3.5 1-1.5h1"/>',
  'birrete': '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
  'estudiante': '<path d="M5 6l7-3 7 3-7 3z"/><path d="M8 7.3V10a4 4 0 0 0 8 0V7.3M19 6v4"/><path d="M4 21v-1a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v1"/><path d="M12 15v3"/>',
  'calculadora': '<rect x="5" y="3" width="14" height="18" rx="2"/><rect x="8" y="6" width="8" height="3" rx=".5"/><path d="M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01" stroke-width="2.2" stroke-linecap="round"/>',

  // Accesos institucionales
  'edificio': '<path d="M12 3 4 7v2h16V7z"/><path d="M6 10v7M10 10v7M14 10v7M18 10v7M3 20h18"/>',
  'calendario-palomita': '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 9h16M9 3v4m6-4v4m-6 7 2 2 4-4"/>',
  'escudo': '<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z"/><path d="M9.5 12l2 2 3.5-4"/>',
  'documento': '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6m-6 4h6"/>',
  'ojo': '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/>',
  'correo': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  'barras': '<path d="M4 19h16M6 16V9m4 7V6m4 10v-5m4 5V8"/>',

  // Interfaz
  'externo': '<path d="M14 5h5v5M19 5l-8 8M11 7H6a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-5"/>',
  'flecha-derecha': '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  'info': '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.5h.01" stroke-width="2.4" stroke-linecap="round"/>',
  'abajo': '<path d="M6 9l6 6 6-6"/>',
  'anterior': '<path d="M15 6l-6 6 6 6"/>',
  'siguiente': '<path d="M9 6l6 6-6 6"/>',
  'pausar': '<path d="M9 6v12M15 6v12"/>',
  'reanudar': '<path d="M8 5l11 7-11 7z"/>',
  'menu': '<path d="M4 7h16M4 12h16M4 17h16"/>',
  'facebook': '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v6h4v-6h3l1-4h-4V8z"/>',
  'x': '<path d="M4 4l16 16M20 4L4 20" stroke-width="2.2"/>',
};

/** Ícono SVG de línea. Uso: `<app-icono nombre="ticket" />` */
@Component({
  selector: 'app-icono',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // display: contents para que el <svg> quede como hijo directo del contenedor (el CSS del portal lo espera así)
  host: { style: 'display: contents' },
  template: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" [attr.stroke-width]="grosor()"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" [attr.class]="clase() || null" [innerHTML]="trazos()"></svg>`,
})
export class Icono {
  readonly nombre = input.required<string>();
  readonly grosor = input(1.8);
  readonly clase = input('');

  private readonly sanitizer = inject(DomSanitizer);
  // Los trazos son constantes de este archivo (no vienen del usuario), por eso es seguro marcarlos como confiables.
  protected readonly trazos = computed(() => this.sanitizer.bypassSecurityTrustHtml(ICONOS[this.nombre()] ?? ''));
}
