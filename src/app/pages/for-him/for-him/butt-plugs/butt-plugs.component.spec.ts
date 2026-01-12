import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtPlugsComponent } from './butt-plugs.component';

describe('ButtPlugsComponent', () => {
  let component: ButtPlugsComponent;
  let fixture: ComponentFixture<ButtPlugsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ButtPlugsComponent]
    });
    fixture = TestBed.createComponent(ButtPlugsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
