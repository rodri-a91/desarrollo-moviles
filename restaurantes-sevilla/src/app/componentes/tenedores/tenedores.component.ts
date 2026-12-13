import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-tenedores',
  templateUrl: './tenedores.component.html',
  styleUrls: ['./tenedores.component.scss'],
  standalone: false,
})
export class TenedoresComponent implements OnInit {
  @Input() cantidad: number = 0

  posiciones: number[] = [1, 2, 3, 4, 5]

  constructor() { }

  // eslint-disable-next-line @angular-eslint/no-empty-lifecycle-method
  ngOnInit() {
  }
}
