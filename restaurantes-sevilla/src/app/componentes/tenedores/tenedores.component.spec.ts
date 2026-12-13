import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular/lazy';

import { TenedoresComponent } from './tenedores.component';

describe('TenedoresComponent', () => {
  let component: TenedoresComponent;
  let fixture: ComponentFixture<TenedoresComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TenedoresComponent],
      imports: [IonicModule.forRoot()],
    });

    fixture = TestBed.createComponent(TenedoresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
