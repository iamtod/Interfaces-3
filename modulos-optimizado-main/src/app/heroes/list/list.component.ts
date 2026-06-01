import { Component } from '@angular/core';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListComponent {

  // Datos base
  public heroeNombres: string[] = ['Spiderman', 'Ironman', 'Hulk', 'She-Hulk', 'Thor'];
  public heroeEliminado?: string;

  // *ngIf toggle
  public mostrarLista: boolean = true;

  // Filtro para *ngFor
  public filtro: string = '';

  // Ciclo de vida
  public mostrarCicloVida: boolean = false;
  public nombreParaCiclo: string = 'Angular Hero';

  // ── Directivas estructurales ──────────────────────
  removerHeroe(): void {
    this.heroeEliminado = this.heroeNombres.pop();
  }

  get heroesFiltrados(): string[] {
    if (!this.filtro.trim()) return this.heroeNombres;
    return this.heroeNombres.filter(h =>
      h.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }

  // ── Directivas de atributo ────────────────────────
  getColor(heroe: string): string {
    const colores: Record<string, string> = {
      'Spiderman': '#e63946',
      'Ironman':   '#e9c46a',
      'Hulk':      '#2a9d8f',
      'She-Hulk':  '#6a4c93',
      'Thor':      '#457b9d'
    };
    return colores[heroe] ?? '#6c757d';
  }
}
