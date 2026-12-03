import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { BASE_URL } from '../app.config';
import { TranslocoHttpLoader } from './transloco-loader.service';

describe('TranslocoHttpLoader', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), { provide: BASE_URL, useValue: '' }],
    });
  });

  it('should be created', () => {
    const loader = TestBed.inject(TranslocoHttpLoader);
    expect(loader).toBeTruthy();
  });
});
