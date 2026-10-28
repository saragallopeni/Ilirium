import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Sara } from './sara';

describe('Sara', () => {
  let component: Sara;
  let fixture: ComponentFixture<Sara>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sara],
    }).compileComponents();

    fixture = TestBed.createComponent(Sara);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
