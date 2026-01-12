import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProstrateMassagerComponent } from './prostrate-massager.component';

describe('ProstrateMassagerComponent', () => {
  let component: ProstrateMassagerComponent;
  let fixture: ComponentFixture<ProstrateMassagerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProstrateMassagerComponent]
    });
    fixture = TestBed.createComponent(ProstrateMassagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
