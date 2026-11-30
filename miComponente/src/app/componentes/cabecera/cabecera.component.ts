import { Component, Input, Output, OnInit, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-cabecera',
  templateUrl: './cabecera.component.html',
  styleUrls: ['./cabecera.component.scss'],
  standalone: false,
})
export class CabeceraComponent implements OnInit {

  @Input('nombre2') nombre2: string | undefined
  @Input('apellidos') apellidos: string | undefined
  @Output() propagar = new EventEmitter<string>()

  mensaje: string = ""
  onPropagar() {
    this.propagar.emit(this.mensaje)
  }

  constructor() { }

  ngOnInit() { }

}
