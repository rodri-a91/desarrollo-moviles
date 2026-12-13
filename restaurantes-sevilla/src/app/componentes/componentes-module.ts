import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular/lazy';
import { TenedoresComponent } from './tenedores/tenedores.component';
import { SeccionCartaComponent } from './seccion-carta/seccion-carta.component';

@NgModule({
  declarations: [TenedoresComponent, SeccionCartaComponent],
  imports: [
    CommonModule, IonicModule
  ],
  exports: [TenedoresComponent, SeccionCartaComponent]
})
export class ComponentesModule { }
