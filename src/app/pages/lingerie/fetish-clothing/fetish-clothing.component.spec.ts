import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FetishClothingComponent } from './fetish-clothing.component';

describe('FetishClothingComponent', () => {
  let component: FetishClothingComponent;
  let fixture: ComponentFixture<FetishClothingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FetishClothingComponent]
    });
    fixture = TestBed.createComponent(FetishClothingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
