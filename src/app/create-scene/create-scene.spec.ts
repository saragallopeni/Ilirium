import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreateScene } from './create-scene';

describe('CreateScene', () => {
  let component: CreateScene;
  let fixture: ComponentFixture<CreateScene>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateScene],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateScene);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
