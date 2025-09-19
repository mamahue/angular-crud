import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegsiterComponentComponent } from './regsiter-component.component';

describe('RegsiterComponentComponent', () => {
  let component: RegsiterComponentComponent;
  let fixture: ComponentFixture<RegsiterComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegsiterComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegsiterComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
