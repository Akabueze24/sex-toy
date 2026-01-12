import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppAndRemoteToyComponent } from './app-and-remote-toy.component';

describe('AppAndRemoteToyComponent', () => {
  let component: AppAndRemoteToyComponent;
  let fixture: ComponentFixture<AppAndRemoteToyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AppAndRemoteToyComponent]
    });
    fixture = TestBed.createComponent(AppAndRemoteToyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
