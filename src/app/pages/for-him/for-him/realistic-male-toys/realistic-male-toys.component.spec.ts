import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RealisticMaleToysComponent } from './realistic-male-toys.component';

describe('RealisticMaleToysComponent', () => {
  let component: RealisticMaleToysComponent;
  let fixture: ComponentFixture<RealisticMaleToysComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RealisticMaleToysComponent]
    });
    fixture = TestBed.createComponent(RealisticMaleToysComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
