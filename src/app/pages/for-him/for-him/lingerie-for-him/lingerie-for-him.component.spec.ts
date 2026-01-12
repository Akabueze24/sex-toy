import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LingerieForHimComponent } from './lingerie-for-him.component';

describe('LingerieForHimComponent', () => {
  let component: LingerieForHimComponent;
  let fixture: ComponentFixture<LingerieForHimComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LingerieForHimComponent]
    });
    fixture = TestBed.createComponent(LingerieForHimComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
