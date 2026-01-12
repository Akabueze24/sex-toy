import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OralSexToyComponent } from './oral-sex-toy.component';

describe('OralSexToyComponent', () => {
  let component: OralSexToyComponent;
  let fixture: ComponentFixture<OralSexToyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OralSexToyComponent]
    });
    fixture = TestBed.createComponent(OralSexToyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
