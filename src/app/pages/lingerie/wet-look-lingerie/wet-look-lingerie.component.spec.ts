import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WetLookLingerieComponent } from './wet-look-lingerie.component';

describe('WetLookLingerieComponent', () => {
  let component: WetLookLingerieComponent;
  let fixture: ComponentFixture<WetLookLingerieComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WetLookLingerieComponent]
    });
    fixture = TestBed.createComponent(WetLookLingerieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
