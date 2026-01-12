import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewLingerieComponent } from './new-lingerie.component';

describe('NewLingerieComponent', () => {
  let component: NewLingerieComponent;
  let fixture: ComponentFixture<NewLingerieComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NewLingerieComponent]
    });
    fixture = TestBed.createComponent(NewLingerieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
