import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StrapOnDildosComponent } from './strap-on-dildos.component';

describe('StrapOnDildosComponent', () => {
  let component: StrapOnDildosComponent;
  let fixture: ComponentFixture<StrapOnDildosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StrapOnDildosComponent]
    });
    fixture = TestBed.createComponent(StrapOnDildosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
