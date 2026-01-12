import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForHERComponent } from './for-her.component';

describe('ForHERComponent', () => {
  let component: ForHERComponent;
  let fixture: ComponentFixture<ForHERComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ForHERComponent]
    });
    fixture = TestBed.createComponent(ForHERComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
