import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TailwindStylingComponent } from './tailwind-styling.component';

describe('TailwindStylingComponent', () => {
  let component: TailwindStylingComponent;
  let fixture: ComponentFixture<TailwindStylingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TailwindStylingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TailwindStylingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
