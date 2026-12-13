import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular/lazy';

import { SeccionCartaComponent } from './seccion-carta.component';

describe('SeccionCartaComponent', () => {
  let component: SeccionCartaComponent;
  let fixture: ComponentFixture<SeccionCartaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SeccionCartaComponent],
      imports: [IonicModule.forRoot()],
    });

    fixture = TestBed.createComponent(SeccionCartaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
