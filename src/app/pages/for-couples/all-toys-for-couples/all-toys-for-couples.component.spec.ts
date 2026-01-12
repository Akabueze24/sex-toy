import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllToysForCouplesComponent } from './all-toys-for-couples.component';

describe('AllToysForCouplesComponent', () => {
  let component: AllToysForCouplesComponent;
  let fixture: ComponentFixture<AllToysForCouplesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AllToysForCouplesComponent]
    });
    fixture = TestBed.createComponent(AllToysForCouplesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
