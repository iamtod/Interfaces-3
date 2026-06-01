import { Component } from '@angular/core';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListComponent {

  public heroeNombres: string[] = ['Spiderman', 'Ironman', 'Hulk', 'She-Hulk', 'Thor'];
  public heroeEliminado?: string;
  public mostrarLista: boolean = true;
  public nombreBuscado: string = '';
  public mostrarCicloVida: boolean = false;
  public nombreParaCiclo: string = 'Angular';

  removerHeroe(): void {
    this.heroeEliminado = this.heroeNombres.pop();
  }

  get heroesFiltrados(): string[] {
    if (!this.nombreBuscado) return this.heroeNombres;
    return this.heroeNombres.filter(h =>
      h.toLowerCase().includes(this.nombreBuscado.toLowerCase())
    );
  }
}
