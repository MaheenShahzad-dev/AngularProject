import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlizaComponent } from './aliza.component';

describe('AlizaComponent', () => {
  let component: AlizaComponent;
  let fixture: ComponentFixture<AlizaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AlizaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlizaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
