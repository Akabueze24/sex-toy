import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RabbitVibratorsComponent } from './rabbit-vibrators.component';

describe('RabbitVibratorsComponent', () => {
  let component: RabbitVibratorsComponent;
  let fixture: ComponentFixture<RabbitVibratorsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RabbitVibratorsComponent]
    });
    fixture = TestBed.createComponent(RabbitVibratorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
