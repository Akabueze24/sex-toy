import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NonRealisticDildosComponent } from './non-realistic-dildos.component';

describe('NonRealisticDildosComponent', () => {
  let component: NonRealisticDildosComponent;
  let fixture: ComponentFixture<NonRealisticDildosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NonRealisticDildosComponent]
    });
    fixture = TestBed.createComponent(NonRealisticDildosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
