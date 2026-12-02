import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlowUp } from './glow-up';

describe('GlowUp', () => {
  let component: GlowUp;
  let fixture: ComponentFixture<GlowUp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GlowUp],
    }).compileComponents();

    fixture = TestBed.createComponent(GlowUp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
