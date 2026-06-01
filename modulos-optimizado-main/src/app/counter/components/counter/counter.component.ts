import { Component, OnInit, OnDestroy } from "@angular/core";

@Component({
    selector: 'counter-component',
    template: `
      <div class="counter-box">
        <h5>⚙️ CounterComponent <span class="badge bg-dark ms-2">CounterModule</span></h5>
        <div class="d-flex align-items-center gap-3 mt-2">
          <h3 class="mb-0">Contador: <span class="badge bg-primary">{{ contador }}</span></h3>
          <button (click)="incrementar(1)"  class="btn btn-success btn-sm">+1</button>
          <button (click)="resetear()"      class="btn btn-secondary btn-sm">Reset</button>
          <button (click)="incrementar(-1)" class="btn btn-danger btn-sm">-1</button>
        </div>
        <p class="text-muted mt-2 mb-0" style="font-size:12px">
          ngOnInit y ngOnDestroy registrados en la consola del navegador.
        </p>
      </div>
    `,
    styles: [`
      .counter-box {
        border: 2px solid #dee2e6;
        border-radius: 10px;
        padding: 16px;
        background: #fff;
        margin-bottom: 16px;
      }
    `]
})
export class CounterComponent implements OnInit, OnDestroy {

    public contador: number = 10;

    ngOnInit(): void {
        console.log('✅ CounterComponent — ngOnInit(): componente listo');
    }

    ngOnDestroy(): void {
        console.warn('💀 CounterComponent — ngOnDestroy(): limpieza ejecutada');
    }

    public incrementar(value: number): void {
        this.contador += value;
    }

    public resetear(): void {
        this.contador = 10;
    }
}
