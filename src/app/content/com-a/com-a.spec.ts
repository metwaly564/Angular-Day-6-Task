import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComA } from './com-a';

describe('ComA', () => {
  let component: ComA;
  let fixture: ComponentFixture<ComA>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComA]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComA);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
