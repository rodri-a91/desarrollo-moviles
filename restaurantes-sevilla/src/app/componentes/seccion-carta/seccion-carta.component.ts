import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-seccion-carta',
  templateUrl: './seccion-carta.component.html',
  styleUrls: ['./seccion-carta.component.scss'],
  standalone: false,
})
export class SeccionCartaComponent implements OnInit {
  @Input() titulo: string = ''
  @Input() icono: string = 'restaurant-outline'
  @Input() platos: string[] = []

  constructor() { }

  // eslint-disable-next-line @angular-eslint/no-empty-lifecycle-method
  ngOnInit() {
  }
}
