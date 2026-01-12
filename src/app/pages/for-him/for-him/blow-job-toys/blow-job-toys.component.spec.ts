import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlowJobToysComponent } from './blow-job-toys.component';

describe('BlowJobToysComponent', () => {
  let component: BlowJobToysComponent;
  let fixture: ComponentFixture<BlowJobToysComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BlowJobToysComponent]
    });
    fixture = TestBed.createComponent(BlowJobToysComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
