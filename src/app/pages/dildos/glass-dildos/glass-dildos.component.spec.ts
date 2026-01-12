import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GlassDildosComponent } from './glass-dildos.component';

describe('GlassDildosComponent', () => {
  let component: GlassDildosComponent;
  let fixture: ComponentFixture<GlassDildosComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GlassDildosComponent]
    });
    fixture = TestBed.createComponent(GlassDildosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
