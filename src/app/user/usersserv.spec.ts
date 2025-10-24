import { TestBed } from '@angular/core/testing';

import { Usersserv } from './usersserv';

describe('Usersserv', () => {
  let service: Usersserv;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Usersserv);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
