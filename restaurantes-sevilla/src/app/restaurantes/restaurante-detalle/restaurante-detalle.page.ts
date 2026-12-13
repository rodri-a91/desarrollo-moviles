/* eslint-disable @angular-eslint/prefer-inject */
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController } from '@ionic/angular/lazy';
import { RestaurantesService } from '../restaurantes.service';
import { Restaurante } from '../restaurante.model';

@Component({
  selector: 'app-restaurante-detalle',
  templateUrl: './restaurante-detalle.page.html',
  styleUrls: ['./restaurante-detalle.page.scss'],
  standalone: false,
})
export class RestauranteDetallePage implements OnInit {

  restauranteId: string | null = null
  restaurante: Restaurante | undefined

  titulo: string = "Detalle del restaurante"
  tituloDescripcion: string = "Sobre el restaurante"
  tituloCarta: string = "Carta"
  tituloEntrantes: string = "Entrantes"
  tituloPrincipales: string = "Platos principales"
  tituloPostres: string = "Postres"
  tituloNoEncontrado: string = "Restaurante no encontrado"

  constructor(private activatedRoute: ActivatedRoute, private restaurantesService: RestaurantesService,
    private router: Router, private alertCtrl: AlertController) { }

  ngOnInit() {
    this.activatedRoute.paramMap.subscribe(paramMap => {
      this.restauranteId = paramMap.get('restauranteId')
      this.restaurante = this.restaurantesService.getRestaurante(this.restauranteId)
    })
  }

  async eliminarRestaurante() {
    const element = await this.alertCtrl.create(
      {
        header: '¿Seguro que quieres eliminar este restaurante?',
        message: 'Desaparecerá del listado',
        buttons: [
          {
            text: 'Cancelar',
            role: 'cancel'
          },
          {
            text: 'Eliminar',
            handler: () => {
              this.restaurantesService.deleteRestaurante(this.restauranteId)
              this.router.navigate(['/restaurantes'])
            }
          }
        ]
      }
    )

    await element.present()
  }

  volverAlListado() {
    this.router.navigate(['/restaurantes'])
  }
}
