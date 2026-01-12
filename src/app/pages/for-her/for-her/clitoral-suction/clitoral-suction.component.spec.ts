import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClitoralSuctionComponent } from './clitoral-suction.component';

describe('ClitoralSuctionComponent', () => {
  let component: ClitoralSuctionComponent;
  let fixture: ComponentFixture<ClitoralSuctionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ClitoralSuctionComponent]
    });
    fixture = TestBed.createComponent(ClitoralSuctionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
