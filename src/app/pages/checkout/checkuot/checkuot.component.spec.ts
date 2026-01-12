import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckuotComponent } from './checkuot.component';

describe('CheckuotComponent', () => {
  let component: CheckuotComponent;
  let fixture: ComponentFixture<CheckuotComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CheckuotComponent]
    });
    fixture = TestBed.createComponent(CheckuotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
