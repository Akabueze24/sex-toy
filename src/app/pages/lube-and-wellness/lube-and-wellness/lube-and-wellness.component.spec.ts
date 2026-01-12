import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LubeAndWellnessComponent } from './lube-and-wellness.component';

describe('LubeAndWellnessComponent', () => {
  let component: LubeAndWellnessComponent;
  let fixture: ComponentFixture<LubeAndWellnessComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LubeAndWellnessComponent]
    });
    fixture = TestBed.createComponent(LubeAndWellnessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
