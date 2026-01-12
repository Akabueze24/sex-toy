import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RingAndSleevesComponent } from './ring-and-sleeves.component';

describe('RingAndSleevesComponent', () => {
  let component: RingAndSleevesComponent;
  let fixture: ComponentFixture<RingAndSleevesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RingAndSleevesComponent]
    });
    fixture = TestBed.createComponent(RingAndSleevesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
