import { TestBed } from '@angular/core/testing';

import { AuthorisetojkenService } from './authorisetojken.service';

describe('AuthorisetojkenService', () => {
  let service: AuthorisetojkenService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthorisetojkenService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
