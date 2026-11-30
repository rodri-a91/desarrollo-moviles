import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-saluda',
  templateUrl: './saluda.component.html',
  styleUrls: ['./saluda.component.scss'],
  standalone: false,
})
export class SaludaComponent implements OnInit {
  texto: string = ""

  @Input('nombre') nombre: string | undefined

  @Output() propagar = new EventEmitter<string>()

  propagarhold: string = "Propagar"
  mensaje: string = ""

  onPropagar() {
    this.propagar.emit(this.mensaje)
  }

  constructor() {
  }

  ngOnInit() {

    this.texto = "Hola, " + this.nombre

  }

}
