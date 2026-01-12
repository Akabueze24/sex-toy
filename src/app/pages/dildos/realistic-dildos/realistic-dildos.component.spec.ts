import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RealisticDildosComponent } from './realistic-dildos.component';

describe('RealisticDildosComponent', () => {
  let component: RealisticDildosComponent;
  let fixture: ComponentFixture<RealisticDildosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RealisticDildosComponent]
    });
    fixture = TestBed.createComponent(RealisticDildosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
