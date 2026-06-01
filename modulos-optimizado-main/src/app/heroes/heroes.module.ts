import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { HeroeComponent } from './heroe/heroe.component';
import { ListComponent } from './list/list.component';
import { LifecycleComponent } from './components/lifecycle/lifecycle.component';

@NgModule({
  declarations: [
    HeroeComponent,
    ListComponent,
    LifecycleComponent
  ],
  exports: [
    HeroeComponent,
    ListComponent
  ],
  imports: [
    CommonModule,
    FormsModule
  ]
})
export class HeroesModule { }
