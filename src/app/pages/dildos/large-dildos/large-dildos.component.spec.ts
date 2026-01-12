import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LargeDildosComponent } from './large-dildos.component';

describe('LargeDildosComponent', () => {
  let component: LargeDildosComponent;
  let fixture: ComponentFixture<LargeDildosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LargeDildosComponent]
    });
    fixture = TestBed.createComponent(LargeDildosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
