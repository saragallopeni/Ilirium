import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WhatWeCreate } from './what-we-create';

describe('WhatWeCreate', () => {
  let component: WhatWeCreate;
  let fixture: ComponentFixture<WhatWeCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhatWeCreate],
    }).compileComponents();

    fixture = TestBed.createComponent(WhatWeCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
