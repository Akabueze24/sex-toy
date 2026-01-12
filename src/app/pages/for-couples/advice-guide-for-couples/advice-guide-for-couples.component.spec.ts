import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdviceGuideForCouplesComponent } from './advice-guide-for-couples.component';

describe('AdviceGuideForCouplesComponent', () => {
  let component: AdviceGuideForCouplesComponent;
  let fixture: ComponentFixture<AdviceGuideForCouplesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdviceGuideForCouplesComponent]
    });
    fixture = TestBed.createComponent(AdviceGuideForCouplesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
