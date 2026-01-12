import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuctionCupDildosComponent } from './suction-cup-dildos.component';

describe('SuctionCupDildosComponent', () => {
  let component: SuctionCupDildosComponent;
  let fixture: ComponentFixture<SuctionCupDildosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SuctionCupDildosComponent]
    });
    fixture = TestBed.createComponent(SuctionCupDildosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
