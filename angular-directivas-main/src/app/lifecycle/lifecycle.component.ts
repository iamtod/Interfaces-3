import {
  Component,
  OnInit,
  OnDestroy,
  OnChanges,
  Input,
  SimpleChanges
} from '@angular/core';

@Component({
  selector: 'app-lifecycle',
  template: `
    <div class="lifecycle-box">
      <h4>🔄 Ciclo de Vida del Componente</h4>
      <p><strong>Nombre recibido:</strong> {{ nombre }}</p>
      <ul class="log-list">
        <li *ngFor="let log of logs" [ngClass]="getLogClass(log)">{{ log }}</li>
      </ul>
    </div>
  `,
  styles: [`
    .lifecycle-box { border: 2px solid #6c757d; border-radius: 8px; padding: 16px; margin: 10px 0; background: #f8f9fa; }
    .log-list { list-style: none; padding: 0; }
    .log-list li { padding: 4px 8px; margin: 3px 0; border-radius: 4px; font-family: monospace; font-size: 13px; }
    .log-init { background: #d4edda; color: #155724; }
    .log-destroy { background: #f8d7da; color: #721c24; }
    .log-changes { background: #cce5ff; color: #004085; }
    .log-default { background: #e2e3e5; color: #383d41; }
  `]
})
export class LifecycleComponent implements OnInit, OnDestroy, OnChanges {

  @Input() nombre: string = '';

  public logs: string[] = [];

  constructor() {
    this.logs.push('⚙️ constructor() — Componente instanciado');
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['nombre']) {
      const prev = changes['nombre'].previousValue ?? 'ninguno';
      const curr = changes['nombre'].currentValue;
      this.logs.push(`🔁 ngOnChanges() — nombre cambió: "${prev}" → "${curr}"`);
    }
  }

  ngOnInit(): void {
    this.logs.push('✅ ngOnInit() — Componente inicializado');
  }

  ngOnDestroy(): void {
    console.log('💀 ngOnDestroy() — Componente destruido');
  }

  getLogClass(log: string): string {
    if (log.includes('ngOnInit') || log.includes('constructor')) return 'log-init';
    if (log.includes('ngOnDestroy')) return 'log-destroy';
    if (log.includes('ngOnChanges')) return 'log-changes';
    return 'log-default';
  }
}
