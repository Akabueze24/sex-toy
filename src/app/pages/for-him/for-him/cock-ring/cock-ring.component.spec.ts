import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CockRingComponent } from './cock-ring.component';

describe('CockRingComponent', () => {
  let component: CockRingComponent;
  let fixture: ComponentFixture<CockRingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CockRingComponent]
    });
    fixture = TestBed.createComponent(CockRingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
