import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CurvedDildosComponent } from './curved-dildos.component';

describe('CurvedDildosComponent', () => {
  let component: CurvedDildosComponent;
  let fixture: ComponentFixture<CurvedDildosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CurvedDildosComponent]
    });
    fixture = TestBed.createComponent(CurvedDildosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
