import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FunAndForeplayComponent } from './fun-and-foreplay.component';

describe('FunAndForeplayComponent', () => {
  let component: FunAndForeplayComponent;
  let fixture: ComponentFixture<FunAndForeplayComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FunAndForeplayComponent]
    });
    fixture = TestBed.createComponent(FunAndForeplayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
