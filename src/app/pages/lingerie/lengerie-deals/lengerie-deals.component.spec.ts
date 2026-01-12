import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LengerieDealsComponent } from './lengerie-deals.component';

describe('LengerieDealsComponent', () => {
  let component: LengerieDealsComponent;
  let fixture: ComponentFixture<LengerieDealsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LengerieDealsComponent]
    });
    fixture = TestBed.createComponent(LengerieDealsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
