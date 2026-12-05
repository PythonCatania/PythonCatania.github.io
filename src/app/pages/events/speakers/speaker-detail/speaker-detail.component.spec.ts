import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { TranslocoService, TranslocoTestingModule } from '@jsverse/transloco';
import { of } from 'rxjs';
import { BASE_URL } from '../../../../app.config';
import { SpeakerDetailComponent } from './speaker-detail.component';

const events = [
  {
    id: 1,
    title: 'Older event',
    date: '2024-01-01',
    url: 'https://www.meetup.com/events/1/',
    speakers: [{ name: 'Stefano Borzì', topic: 'Vecchio talk', topicEn: 'Old talk' }],
  },
  {
    id: 2,
    title: 'Newer event',
    date: '2025-01-01',
    url: 'https://www.meetup.com/events/2/',
    speakers: [
      { name: 'Stefano Borzì', topic: 'Nuovo talk', topicEn: 'New talk', slide: 'https://slides' },
      { name: 'Andrea Modica', topic: 'Altro', topicEn: 'Other' },
    ],
  },
];

describe('SpeakerDetailComponent', () => {
  let httpMock: HttpTestingController;

  function setup(slug: string) {
    TestBed.configureTestingModule({
      imports: [
        SpeakerDetailComponent,
        TranslocoTestingModule.forRoot({
          langs: { it: { events: { speakerNotFound: 'Speaker non trovato' } }, en: {} },
          translocoConfig: { availableLangs: ['it', 'en'], defaultLang: 'it' },
        }),
      ],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: BASE_URL, useValue: '' },
        { provide: ActivatedRoute, useValue: { paramMap: of(convertToParamMap({ slug })) } },
      ],
    });
    httpMock = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(SpeakerDetailComponent);
    httpMock.expectOne('/data/events.json').flush(events);
    return fixture;
  }

  afterEach(() => httpMock.verify());

  it('should list only the speaker events, newest first, with their links', async () => {
    const fixture = setup('stefano-borzi');
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toContain('Stefano Borzì');
    const titles = Array.from(element.querySelectorAll('h2'), (heading) => heading.textContent?.trim());
    expect(titles).toEqual(['Newer event', 'Older event']);
    expect(element.textContent).toContain('Nuovo talk');
    expect(element.textContent).not.toContain('Altro');
    expect(element.querySelector('a[href="/events/2"]')).not.toBeNull();
    expect(element.querySelector('a[href="https://www.meetup.com/events/2/"]')).not.toBeNull();
    expect(element.querySelector('a[href="https://slides"]')).not.toBeNull();
  });

  it('should show the English topic when English is active', async () => {
    const fixture = setup('stefano-borzi');
    TestBed.inject(TranslocoService).setActiveLang('en');
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('New talk');
  });

  it('should show a not found message for an unknown slug', async () => {
    const fixture = setup('nobody');
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Speaker non trovato');
  });
});
