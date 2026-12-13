/* eslint-disable @angular-eslint/prefer-inject */
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, IonInput } from '@ionic/angular/lazy';
import { RestaurantesService } from '../restaurantes.service';

@Component({
  selector: 'app-restaurante-nuevo',
  templateUrl: './restaurante-nuevo.page.html',
  styleUrls: ['./restaurante-nuevo.page.scss'],
  standalone: false,
})
export class RestauranteNuevoPage implements OnInit {
  titulo: string = "Nuevo restaurante"
  tituloDatos: string = "Datos del restaurante"
  tituloTenedores: string = "Número de tenedores *"
  tituloCarta: string = "Carta básica *"
  tituloEntrantes: string = "Entrantes"
  tituloPrincipales: string = "Platos principales"
  tituloPostres: string = "Postres"
  textoObligatorios: string = "Los campos con * son obligatorios"
  textoCarta: string = "Escribe un plato y pulsa Añadir. Hace falta al menos uno."

  nombre: string = ''
  direccion: string = ''
  telefono: string = ''
  descripcion: string = ''
  imagenURL: string = ''
  tenedores: number = 0

  entrantes: string[] = []
  principales: string[] = []
  postres: string[] = []

  opcionesTenedores: number[] = [1, 2, 3, 4, 5]

  constructor(private restaurantesService: RestaurantesService, private router: Router, private alertCtrl: AlertController) { }

  // eslint-disable-next-line @angular-eslint/no-empty-lifecycle-method
  ngOnInit() {
  }

  seleccionarTenedores(tenedores: number) {
    this.tenedores = tenedores
  }

  anadirPlato(categoria: string, plato: IonInput) {
    if (plato.value) {
      const nuevoPlato = String(plato.value)

      if (categoria === 'entrantes') {
        this.entrantes = [...this.entrantes, nuevoPlato]
      } else if (categoria === 'principales') {
        this.principales = [...this.principales, nuevoPlato]
      } else {
        this.postres = [...this.postres, nuevoPlato]
      }

      plato.value = ''
    }
  }

  async guardarRestaurante() {
    let errores = ''

    if (this.nombre === '') {
      errores = errores + 'Falta el nombre. '
    }
    if (this.direccion === '') {
      errores = errores + 'Falta la dirección. '
    }
    if (this.tenedores === 0) {
      errores = errores + 'Elige el número de tenedores. '
    }
    if (this.telefono.length < 9) {
      errores = errores + 'El teléfono debe tener al menos 9 cifras. '
    }
    if (this.descripcion === '') {
      errores = errores + 'Falta la descripción. '
    }
    if (this.imagenURL === '') {
      errores = errores + 'Falta la URL de la foto. '
    }
    if (this.entrantes.length + this.principales.length + this.postres.length === 0) {
      errores = errores + 'Añade al menos un plato a la carta. '
    }

    if (errores !== '') {
      const element = await this.alertCtrl.create(
        {
          header: 'Revisa el formulario',
          message: errores,
          buttons: [
            {
              text: 'Entendido',
              role: 'cancel'
            }
          ]
        }
      )
      await element.present()
      return
    }

    this.restaurantesService.addRestaurante({
      id: '',
      nombre: this.nombre,
      direccion: this.direccion,
      tenedores: this.tenedores,
      telefono: this.telefono,
      descripcion: this.descripcion,
      imagenURL: this.imagenURL,
      entrantes: this.entrantes,
      principales: this.principales,
      postres: this.postres
    })

    this.router.navigate(['/restaurantes'])
  }
}
