import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WomanizerComponent } from './womanizer.component';

describe('WomanizerComponent', () => {
  let component: WomanizerComponent;
  let fixture: ComponentFixture<WomanizerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WomanizerComponent]
    });
    fixture = TestBed.createComponent(WomanizerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
