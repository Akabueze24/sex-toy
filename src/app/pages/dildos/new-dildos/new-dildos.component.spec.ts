import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewDildosComponent } from './new-dildos.component';

describe('NewDildosComponent', () => {
  let component: NewDildosComponent;
  let fixture: ComponentFixture<NewDildosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NewDildosComponent]
    });
    fixture = TestBed.createComponent(NewDildosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
