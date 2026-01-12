import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BulletVibratorsComponent } from './bullet-vibrators.component';

describe('BulletVibratorsComponent', () => {
  let component: BulletVibratorsComponent;
  let fixture: ComponentFixture<BulletVibratorsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BulletVibratorsComponent]
    });
    fixture = TestBed.createComponent(BulletVibratorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
