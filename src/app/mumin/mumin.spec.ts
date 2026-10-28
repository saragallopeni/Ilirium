import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Mumin } from './mumin';

describe('Mumin', () => {
  let component: Mumin;
  let fixture: ComponentFixture<Mumin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mumin],
    }).compileComponents();

    fixture = TestBed.createComponent(Mumin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
