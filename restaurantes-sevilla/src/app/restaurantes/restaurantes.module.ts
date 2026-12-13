import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { RestaurantesPageRoutingModule } from './restaurantes-routing.module';
import { ComponentesModule } from '../componentes/componentes-module';
import { RestaurantesPage } from './restaurantes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RestaurantesPageRoutingModule,
    ComponentesModule
  ],
  declarations: [RestaurantesPage]
})
export class RestaurantesPageModule {}
