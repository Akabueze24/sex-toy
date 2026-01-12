import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdviceGuideForLingerieComponent } from './advice-guide-for-lingerie.component';

describe('AdviceGuideForLingerieComponent', () => {
  let component: AdviceGuideForLingerieComponent;
  let fixture: ComponentFixture<AdviceGuideForLingerieComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdviceGuideForLingerieComponent]
    });
    fixture = TestBed.createComponent(AdviceGuideForLingerieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
