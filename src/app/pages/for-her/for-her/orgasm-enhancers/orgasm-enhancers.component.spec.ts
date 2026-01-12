import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrgasmEnhancersComponent } from './orgasm-enhancers.component';

describe('OrgasmEnhancersComponent', () => {
  let component: OrgasmEnhancersComponent;
  let fixture: ComponentFixture<OrgasmEnhancersComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OrgasmEnhancersComponent]
    });
    fixture = TestBed.createComponent(OrgasmEnhancersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
