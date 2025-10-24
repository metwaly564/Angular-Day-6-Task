import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserEvent } from './user-event';

describe('UserEvent', () => {
  let component: UserEvent;
  let fixture: ComponentFixture<UserEvent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserEvent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserEvent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
