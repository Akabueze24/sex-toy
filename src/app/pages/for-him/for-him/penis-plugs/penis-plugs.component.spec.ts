import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PenisPlugsComponent } from './penis-plugs.component';

describe('PenisPlugsComponent', () => {
  let component: PenisPlugsComponent;
  let fixture: ComponentFixture<PenisPlugsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PenisPlugsComponent]
    });
    fixture = TestBed.createComponent(PenisPlugsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
