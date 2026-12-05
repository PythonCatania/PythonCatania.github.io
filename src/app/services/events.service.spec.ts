import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { BASE_URL } from '../app.config';
import { EventsService } from './events.service';

describe('EventsService', () => {
  let service: EventsService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), { provide: BASE_URL, useValue: '/base' }],
    });
    service = TestBed.inject(EventsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should load the events from the base url', async () => {
    const events = firstValueFrom(service.getEvents());
    httpMock.expectOne('/base/data/events.json').flush([]);
    expect(await events).toEqual([]);
  });

  it('should group the speakers of the loaded events', async () => {
    const speakers = firstValueFrom(service.getSpeakers());
    httpMock
      .expectOne('/base/data/events.json')
      .flush([{ id: 1, date: '2025-01-01', speakers: [{ name: 'Stefano Borzì', topic: 'A', topicEn: 'A' }] }]);
    const [speaker] = await speakers;
    expect(speaker.slug).toBe('stefano-borzi');
    expect(speaker.talks.length).toBe(1);
  });
});
