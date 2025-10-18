import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfigArComponent } from './config-ar.component';

describe('ConfigArComponent', () => {
  let component: ConfigArComponent;
  let fixture: ComponentFixture<ConfigArComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ConfigArComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfigArComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
