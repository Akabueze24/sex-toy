import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FleshLightComponent } from './flesh-light.component';

describe('FleshLightComponent', () => {
  let component: FleshLightComponent;
  let fixture: ComponentFixture<FleshLightComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FleshLightComponent]
    });
    fixture = TestBed.createComponent(FleshLightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
