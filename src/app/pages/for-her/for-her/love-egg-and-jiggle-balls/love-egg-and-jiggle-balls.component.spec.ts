import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoveEggAndJiggleBallsComponent } from './love-egg-and-jiggle-balls.component';

describe('LoveEggAndJiggleBallsComponent', () => {
  let component: LoveEggAndJiggleBallsComponent;
  let fixture: ComponentFixture<LoveEggAndJiggleBallsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LoveEggAndJiggleBallsComponent]
    });
    fixture = TestBed.createComponent(LoveEggAndJiggleBallsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
