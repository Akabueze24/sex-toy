import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdviceGuidesComponent } from './advice-guides.component';

describe('AdviceGuidesComponent', () => {
  let component: AdviceGuidesComponent;
  let fixture: ComponentFixture<AdviceGuidesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdviceGuidesComponent]
    });
    fixture = TestBed.createComponent(AdviceGuidesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
