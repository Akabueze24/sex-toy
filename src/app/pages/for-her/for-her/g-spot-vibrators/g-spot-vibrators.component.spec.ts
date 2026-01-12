import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GSpotVibratorsComponent } from './g-spot-vibrators.component';

describe('GSpotVibratorsComponent', () => {
  let component: GSpotVibratorsComponent;
  let fixture: ComponentFixture<GSpotVibratorsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GSpotVibratorsComponent]
    });
    fixture = TestBed.createComponent(GSpotVibratorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
