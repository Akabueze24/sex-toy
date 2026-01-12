import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MassageWandComponent } from './massage-wand.component';

describe('MassageWandComponent', () => {
  let component: MassageWandComponent;
  let fixture: ComponentFixture<MassageWandComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MassageWandComponent]
    });
    fixture = TestBed.createComponent(MassageWandComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
