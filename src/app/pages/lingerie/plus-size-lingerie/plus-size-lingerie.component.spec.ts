import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlusSizeLingerieComponent } from './plus-size-lingerie.component';

describe('PlusSizeLingerieComponent', () => {
  let component: PlusSizeLingerieComponent;
  let fixture: ComponentFixture<PlusSizeLingerieComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PlusSizeLingerieComponent]
    });
    fixture = TestBed.createComponent(PlusSizeLingerieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
