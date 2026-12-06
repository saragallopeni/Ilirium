import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThreeGraphs } from './three-graphs';

describe('ThreeGraphs', () => {
  let component: ThreeGraphs;
  let fixture: ComponentFixture<ThreeGraphs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThreeGraphs],
    }).compileComponents();

    fixture = TestBed.createComponent(ThreeGraphs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
