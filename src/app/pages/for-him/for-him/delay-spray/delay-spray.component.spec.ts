import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DelaySprayComponent } from './delay-spray.component';

describe('DelaySprayComponent', () => {
  let component: DelaySprayComponent;
  let fixture: ComponentFixture<DelaySprayComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DelaySprayComponent]
    });
    fixture = TestBed.createComponent(DelaySprayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
