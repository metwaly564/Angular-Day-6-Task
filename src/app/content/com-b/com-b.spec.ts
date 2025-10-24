import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComB } from './com-b';

describe('ComB', () => {
  let component: ComB;
  let fixture: ComponentFixture<ComB>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComB]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComB);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
