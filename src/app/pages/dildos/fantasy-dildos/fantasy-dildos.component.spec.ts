import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FantasyDildosComponent } from './fantasy-dildos.component';

describe('FantasyDildosComponent', () => {
  let component: FantasyDildosComponent;
  let fixture: ComponentFixture<FantasyDildosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FantasyDildosComponent]
    });
    fixture = TestBed.createComponent(FantasyDildosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
