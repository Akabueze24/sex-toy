import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LingerieComponent } from './lingerie.component';

describe('LingerieComponent', () => {
  let component: LingerieComponent;
  let fixture: ComponentFixture<LingerieComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LingerieComponent]
    });
    fixture = TestBed.createComponent(LingerieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
