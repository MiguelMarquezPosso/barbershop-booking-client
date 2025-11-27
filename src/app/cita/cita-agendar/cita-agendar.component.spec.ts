import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitaAgendarComponent } from './cita-agendar.component';

describe('CitaAgendarComponent', () => {
  let component: CitaAgendarComponent;
  let fixture: ComponentFixture<CitaAgendarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CitaAgendarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CitaAgendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
