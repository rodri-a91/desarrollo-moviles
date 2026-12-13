import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'restaurantes',
    pathMatch: 'full'
  },
  {
    path: 'restaurantes',
    children:
      [
        {
          path: "",
          loadChildren: () => import('./restaurantes/restaurantes.module').then(m => m.RestaurantesPageModule)
        },
        {
          path: ":restauranteId",
          loadChildren: () => import('./restaurantes/restaurante-detalle/restaurante-detalle.module').then(m => m.RestauranteDetallePageModule)
        }
      ]
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
