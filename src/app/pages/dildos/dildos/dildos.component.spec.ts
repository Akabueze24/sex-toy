import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DildosComponent } from './dildos.component';

describe('DildosComponent', () => {
  let component: DildosComponent;
  let fixture: ComponentFixture<DildosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DildosComponent]
    });
    fixture = TestBed.createComponent(DildosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
