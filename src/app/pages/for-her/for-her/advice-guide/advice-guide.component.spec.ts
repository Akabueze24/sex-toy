import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdviceGuideComponent } from './advice-guide.component';

describe('AdviceGuideComponent', () => {
  let component: AdviceGuideComponent;
  let fixture: ComponentFixture<AdviceGuideComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdviceGuideComponent]
    });
    fixture = TestBed.createComponent(AdviceGuideComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
