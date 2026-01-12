import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PenisExtenderAndSleevesComponent } from './penis-extender-and-sleeves.component';

describe('PenisExtenderAndSleevesComponent', () => {
  let component: PenisExtenderAndSleevesComponent;
  let fixture: ComponentFixture<PenisExtenderAndSleevesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PenisExtenderAndSleevesComponent]
    });
    fixture = TestBed.createComponent(PenisExtenderAndSleevesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
