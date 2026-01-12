import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StrapOnComponent } from './strap-on.component';

describe('StrapOnComponent', () => {
  let component: StrapOnComponent;
  let fixture: ComponentFixture<StrapOnComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StrapOnComponent]
    });
    fixture = TestBed.createComponent(StrapOnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
