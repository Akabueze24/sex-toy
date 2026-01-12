import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeVibeComponent } from './we-vibe.component';

describe('WeVibeComponent', () => {
  let component: WeVibeComponent;
  let fixture: ComponentFixture<WeVibeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WeVibeComponent]
    });
    fixture = TestBed.createComponent(WeVibeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
