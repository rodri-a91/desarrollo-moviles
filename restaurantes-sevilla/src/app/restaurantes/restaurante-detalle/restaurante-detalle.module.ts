import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { RestauranteDetallePageRoutingModule } from './restaurante-detalle-routing.module';
import { ComponentesModule } from '../../componentes/componentes-module';
import { RestauranteDetallePage } from './restaurante-detalle.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RestauranteDetallePageRoutingModule,
    ComponentesModule
  ],
  declarations: [RestauranteDetallePage]
})
export class RestauranteDetallePageModule {}
