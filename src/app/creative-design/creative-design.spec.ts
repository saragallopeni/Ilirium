import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreativeDesign } from './creative-design';

describe('CreativeDesign', () => {
  let component: CreativeDesign;
  let fixture: ComponentFixture<CreativeDesign>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreativeDesign],
    }).compileComponents();

    fixture = TestBed.createComponent(CreativeDesign);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
