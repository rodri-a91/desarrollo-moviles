import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RestauranteNuevoPage } from './restaurante-nuevo.page';

const routes: Routes = [
  {
    path: '',
    component: RestauranteNuevoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RestauranteNuevoPageRoutingModule {}
