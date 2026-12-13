/* eslint-disable @angular-eslint/prefer-inject */
import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular/lazy';
import { RestaurantesService } from './restaurantes.service';
import { Restaurante } from './restaurante.model';

@Component({
  selector: 'app-restaurantes',
  templateUrl: './restaurantes.page.html',
  styleUrls: ['./restaurantes.page.scss'],
  standalone: false,
})
export class RestaurantesPage implements OnInit {
  titulo: string = "Restaurantes de Sevilla"
  tituloFiltro: string = "Filtrar por tenedores"

  restaurantes = signal<Restaurante[]>([])

  filtroTenedores: number = 0
  opcionesTenedores: number[] = [1, 2, 3, 4, 5]

  constructor(private restaurantesService: RestaurantesService, private router: Router, private alertCtrl: AlertController) { }

  ngOnInit() {
    this.cargarRestaurantes()
  }

  ionViewWillEnter() {
    this.cargarRestaurantes()
  }

  cargarRestaurantes() {
    this.restaurantes.set(this.restaurantesService.getRestaurantesPorTenedores(this.filtroTenedores))
  }

  filtrar(tenedores: number) {
    this.filtroTenedores = tenedores
    this.cargarRestaurantes()
  }

  nuevoRestaurante() {
    this.router.navigate(['/restaurantes/restaurante-nuevo'])
  }

  async eliminarRestaurante(restaurante: Restaurante) {
    const element = await this.alertCtrl.create(
      {
        header: '¿Seguro que quieres eliminar este restaurante?',
        message: restaurante.nombre + ' desaparecerá del listado',
        buttons: [
          {
            text: 'Cancelar',
            role: 'cancel'
          },
          {
            text: 'Eliminar',
            handler: () => {
              this.restaurantesService.deleteRestaurante(restaurante.id)
              this.cargarRestaurantes()
            }
          }
        ]
      }
    )

    await element.present()
  }
}
