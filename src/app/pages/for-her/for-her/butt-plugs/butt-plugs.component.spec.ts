import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtPLugsComponent } from './butt-plugs.component';

describe('ButtPLugsComponent', () => {
  let component: ButtPLugsComponent;
  let fixture: ComponentFixture<ButtPLugsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ButtPLugsComponent]
    });
    fixture = TestBed.createComponent(ButtPLugsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
