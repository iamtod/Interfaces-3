import {
  Component,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges
} from '@angular/core';

@Component({
  selector: 'app-lifecycle',
  template: `
    <div class="lifecycle-box">
      <h5 class="lifecycle-title">🔄 Ciclo de Vida — Componente Hijo</h5>
      <p class="mb-1"><strong>@Input() nombre recibido:</strong>
        <span class="badge bg-secondary ms-2">{{ nombre }}</span>
      </p>
      <p class="text-muted mb-2" style="font-size:12px">
        Cambia el nombre o presiona "Destruir" para ver los hooks en acción.
      </p>
      <ul class="log-list">
        <li *ngFor="let log of logs" [ngClass]="getLogClass(log)">
          {{ log }}
        </li>
      </ul>
    </div>
  `,
  styles: [`
    .lifecycle-box {
      border: 2px dashed #6c757d;
      border-radius: 10px;
      padding: 16px;
      margin-top: 12px;
      background: #f8f9fa;
    }
    .lifecycle-title { color: #495057; font-weight: 700; margin-bottom: 10px; }
    .log-list { list-style: none; padding: 0; margin: 0; }
    .log-list li {
      padding: 5px 10px;
      margin: 4px 0;
      border-radius: 6px;
      font-family: 'Courier New', monospace;
      font-size: 13px;
    }
    .log-constructor { background: #e2e3e5; color: #383d41; }
    .log-init       { background: #d4edda; color: #155724; }
    .log-changes    { background: #cce5ff; color: #004085; }
    .log-destroy    { background: #f8d7da; color: #721c24; }
  `]
})
export class LifecycleComponent implements OnInit, OnChanges, OnDestroy {

  @Input() nombre: string = '';

  public logs: string[] = [];
  private changeCount: number = 0;

  constructor() {
    this.addLog('constructor', '⚙️  constructor() — componente instanciado');
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['nombre']) {
      this.changeCount++;
      const prev = changes['nombre'].previousValue ?? '(ninguno)';
      const curr = changes['nombre'].currentValue;
      const isFirst = changes['nombre'].firstChange ? ' [primer cambio]' : '';
      this.addLog('changes', `🔁 ngOnChanges() #${this.changeCount} — "${prev}" → "${curr}"${isFirst}`);
    }
  }

  ngOnInit(): void {
    this.addLog('init', '✅ ngOnInit() — componente inicializado y listo');
  }

  ngOnDestroy(): void {
    console.warn('💀 ngOnDestroy() — LifecycleComponent destruido. Limpieza de suscripciones aquí.');
  }

  private addLog(type: string, message: string): void {
    const time = new Date().toLocaleTimeString();
    this.logs.push(`[${time}] ${message}`);
  }

  getLogClass(log: string): string {
    if (log.includes('constructor')) return 'log-constructor';
    if (log.includes('ngOnInit'))   return 'log-init';
    if (log.includes('ngOnChanges')) return 'log-changes';
    if (log.includes('ngOnDestroy')) return 'log-destroy';
    return '';
  }
}
