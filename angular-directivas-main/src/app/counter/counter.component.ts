import { Component, OnInit, OnDestroy } from "@angular/core";

@Component({
    selector: 'counter-component',
    template: `
     <div class="d-flex align-items-center gap-3">
       <h2 class="mb-0">Contador: <span class="badge bg-primary">{{contador}}</span></h2>
       <button (click)="incrementar(1)" class="btn btn-success">+1</button>
       <button (click)="resetear()" class="btn btn-secondary">Reset</button>
       <button (click)="incrementar(-1)" class="btn btn-danger">-1</button>
     </div>
     <p class="text-muted mt-2"><small>ngOnInit y ngOnDestroy registrados en consola</small></p>
    `
})
export class CounterComponent implements OnInit, OnDestroy {

    public contador: number = 10;

    ngOnInit(): void {
        console.log('✅ CounterComponent — ngOnInit()');
    }

    ngOnDestroy(): void {
        console.log('💀 CounterComponent — ngOnDestroy()');
    }

    public incrementar(value: number): void {
        this.contador += value;
    }

    public resetear(): void {
        this.contador = 10;
    }
}
