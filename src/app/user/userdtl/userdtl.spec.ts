import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Userdtl } from './userdtl';

describe('Userdtl', () => {
  let component: Userdtl;
  let fixture: ComponentFixture<Userdtl>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Userdtl]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Userdtl);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
