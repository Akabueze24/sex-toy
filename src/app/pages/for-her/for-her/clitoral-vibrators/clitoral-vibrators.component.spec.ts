import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClitoralVibratorsComponent } from './clitoral-vibrators.component';

describe('ClitoralVibratorsComponent', () => {
  let component: ClitoralVibratorsComponent;
  let fixture: ComponentFixture<ClitoralVibratorsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ClitoralVibratorsComponent]
    });
    fixture = TestBed.createComponent(ClitoralVibratorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
