import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BondageComponent } from './bondage.component';

describe('BondageComponent', () => {
  let component: BondageComponent;
  let fixture: ComponentFixture<BondageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BondageComponent]
    });
    fixture = TestBed.createComponent(BondageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
