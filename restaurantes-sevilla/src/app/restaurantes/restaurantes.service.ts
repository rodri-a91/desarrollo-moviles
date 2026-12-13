import { Injectable } from '@angular/core';
import { Restaurante } from './restaurante.model';

@Injectable({
  providedIn: 'root'
})
export class RestaurantesService {

  private restaurantes: Restaurante[] = [
    {
      id: '1',
      nombre: 'El Rinconcillo',
      direccion: 'C/ Gerona, 40, 41003 Sevilla',
      tenedores: 2,
      telefono: '954 22 31 83',
      descripcion: 'Considerada la taberna más antigua de Sevilla, abierta desde 1670. ' +
      'Conserva su barra de madera, los azulejos y la costumbre de apuntar la cuenta con tiza sobre el mostrador.',
      imagenURL: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
      entrantes: ['Espinacas con garbanzos', 'Jamón ibérico de bellota', 'Chacinas ibéricas'],
      principales: ['Bacalao frito', 'Pringá', 'Croquetas caseras'],
      postres: ['Tocino de cielo', 'Torrijas']
    },
    {
      id: '2',
      nombre: 'Eslava',
      direccion: 'C/ Eslava, 3, 41002 Sevilla',
      tenedores: 3,
      telefono: '954 90 65 68',
      descripcion: 'Bar y restaurante del barrio de San Lorenzo, famoso por su cocina de autor en formato tapa. ' +
      'Varias de sus creaciones han ganado concursos de tapas en la ciudad.',
      imagenURL: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
      entrantes: ['Cigarro para Bécquer', 'Huevo a baja temperatura sobre bizcocho de boletus'],
      principales: ['Costillas a la miel de romero', 'Solomillo al whisky', 'Lomo de bacalao confitado'],
      postres: ['Torrija de brioche', 'Tarta de queso']
    },
    {
      id: '3',
      nombre: 'Bodeguita Romero',
      direccion: 'C/ Harinas, 10, 41001 Sevilla',
      tenedores: 2,
      telefono: '954 22 95 56',
      descripcion: 'Bodeguita familiar junto a la plaza de toros de la Maestranza. ' +
      'Su montadito de pringá es uno de los más conocidos de Sevilla.',
      imagenURL: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
      entrantes: ['Salmorejo', 'Ensaladilla', 'Montadito de pringá'],
      principales: ['Carrillada ibérica', 'Rabo de toro', 'Bacalao con tomate'],
      postres: ['Arroz con leche', 'Flan casero']
    },
    {
      id: '4',
      nombre: 'Abantal',
      direccion: 'C/ Alcalde José de la Bandera, 7, 41003 Sevilla',
      tenedores: 5,
      telefono: '954 54 00 00',
      descripcion: 'Restaurante de alta cocina, uno de los referentes gastronómicos de la ciudad. ' +
      'Propone menús degustación que reinterpretan el recetario andaluz con producto de temporada.',
      imagenURL: 'https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=800&q=80',
      entrantes: ['Gazpacho de temporada', 'Quisquillas de Motril'],
      principales: ['Pichón asado', 'Pescado de lonja con pil-pil de sus espinas'],
      postres: ['Naranja amarga de Sevilla', 'Chocolate y aceite de oliva']
    },
    {
      id: '5',
      nombre: 'Taberna del Alabardero',
      direccion: 'C/ Zaragoza, 20, 41001 Sevilla',
      tenedores: 4,
      telefono: '954 50 27 21',
      descripcion: 'Casa palacio del siglo XIX en el barrio del Arenal que alberga restaurante, ' +
      'escuela de hostelería y hotel. Cocina andaluza clásica en un entorno señorial.',
      imagenURL: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
      entrantes: ['Ajoblanco con uvas', 'Croquetas de puchero'],
      principales: ['Rabo de toro estofado', 'Lubina a la sal', 'Presa ibérica'],
      postres: ['Tocino de cielo', 'Pestiños con miel']
    },
    {
      id: '6',
      nombre: 'Las Teresas',
      direccion: 'C/ Santa Teresa, 2, 41004 Sevilla',
      tenedores: 1,
      telefono: '954 21 30 69',
      descripcion: 'Taberna centenaria en pleno barrio de Santa Cruz, con jamones colgados del techo ' +
      'y fotos antiguas de la Semana Santa en las paredes.',
      imagenURL: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=800&q=80',
      entrantes: ['Queso viejo', 'Aceitunas aliñadas', 'Salmorejo'],
      principales: ['Solomillo al whisky', 'Pavía de bacalao', 'Pimientos rellenos'],
      postres: ['Tarta de la abuela']
    }
  ];

  private ultimoId: number = 6

  constructor() { }

  getRestaurantes() {
    return [...this.restaurantes]
  }

  getRestaurante(restauranteId: string | null) {
    return this.restaurantes.find(restaurante => {
      return restaurante.id === restauranteId
    })
  }

  getRestaurantesPorTenedores(tenedores: number) {
    if (tenedores === 0) {
      return this.getRestaurantes()
    }
    return this.restaurantes.filter(restaurante => {
      return restaurante.tenedores === tenedores
    })
  }

  addRestaurante(restaurante: Restaurante) {
    this.ultimoId = this.ultimoId + 1
    restaurante.id = this.ultimoId.toString()

    this.restaurantes.push(restaurante)
  }

  deleteRestaurante(restauranteId: string | null) {
    this.restaurantes = this.restaurantes.filter(restaurante => {
      return restaurante.id !== restauranteId
    })
  }
}
