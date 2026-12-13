import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RestauranteNuevoPage } from './restaurante-nuevo.page';

describe('RestauranteNuevoPage', () => {
  let component: RestauranteNuevoPage;
  let fixture: ComponentFixture<RestauranteNuevoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RestauranteNuevoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
