import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllVibratorsComponent } from './all-vibrators.component';

describe('AllVibratorsComponent', () => {
  let component: AllVibratorsComponent;
  let fixture: ComponentFixture<AllVibratorsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AllVibratorsComponent]
    });
    fixture = TestBed.createComponent(AllVibratorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
