import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrotchlessComponent } from './crotchless.component';

describe('CrotchlessComponent', () => {
  let component: CrotchlessComponent;
  let fixture: ComponentFixture<CrotchlessComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CrotchlessComponent]
    });
    fixture = TestBed.createComponent(CrotchlessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
