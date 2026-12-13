import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { RestauranteNuevoPageRoutingModule } from './restaurante-nuevo-routing.module';
import { ComponentesModule } from '../../componentes/componentes-module';
import { RestauranteNuevoPage } from './restaurante-nuevo.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RestauranteNuevoPageRoutingModule,
    ComponentesModule
  ],
  declarations: [RestauranteNuevoPage]
})
export class RestauranteNuevoPageModule {}
