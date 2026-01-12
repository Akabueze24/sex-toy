import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CouplesVibratorComponent } from './couples-vibrator.component';

describe('CouplesVibratorComponent', () => {
  let component: CouplesVibratorComponent;
  let fixture: ComponentFixture<CouplesVibratorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CouplesVibratorComponent]
    });
    fixture = TestBed.createComponent(CouplesVibratorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
