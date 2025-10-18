import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MasqArComponent } from './masq-ar.component';

describe('MasqArComponent', () => {
  let component: MasqArComponent;
  let fixture: ComponentFixture<MasqArComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MasqArComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MasqArComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
