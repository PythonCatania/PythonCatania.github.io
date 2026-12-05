import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { BASE_URL } from '../../../app.config';
import { SpeakersComponent } from './speakers.component';

describe('SpeakersComponent', () => {
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        SpeakersComponent,
        TranslocoTestingModule.forRoot({
          langs: {
            it: {
              events: {
                speakers: 'Speaker',
                noSpeakers: 'Nessuno',
                noSpeakersMatch: 'Nessuna corrispondenza',
                searchSpeakers: 'Cerca uno speaker',
                talkCount: 'Talk: {{ count }}',
              },
            },
          },
          translocoConfig: { availableLangs: ['it'], defaultLang: 'it' },
          preloadLangs: true,
        }),
      ],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: BASE_URL, useValue: '' },
      ],
    });
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should list the speakers alphabetically with a link to their page', async () => {
    const fixture = TestBed.createComponent(SpeakersComponent);
    httpMock.expectOne('/data/events.json').flush([
      { id: 2, date: '2025-01-01', speakers: [{ name: 'Stefano Borzì', topic: 'B', topicEn: 'B' }] },
      { id: 1, date: '2024-01-01', speakers: [{ name: 'Andrea Modica', topic: 'A', topicEn: 'A' }] },
    ]);
    await fixture.whenStable();
    const anchors = (fixture.nativeElement as HTMLElement).querySelectorAll('ul a[href*="speakers/"]');
    expect(Array.from(anchors, (anchor) => anchor.getAttribute('href'))).toEqual([
      '/events/speakers/andrea-modica',
      '/events/speakers/stefano-borzi',
    ]);
    expect(anchors[0].textContent).toContain('Talk: 1');
  });

  it('should show the empty state without speakers', async () => {
    const fixture = TestBed.createComponent(SpeakersComponent);
    httpMock.expectOne('/data/events.json').flush([]);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Nessuno');
  });

  it('should filter the speakers by name ignoring case and accents', async () => {
    const fixture = TestBed.createComponent(SpeakersComponent);
    httpMock.expectOne('/data/events.json').flush([
      {
        id: 1,
        date: '2025-01-01',
        speakers: [
          { name: 'Stefano Borzì', topic: 'B', topicEn: 'B' },
          { name: 'Andrea Modica', topic: 'A', topicEn: 'A' },
        ],
      },
    ]);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const input = element.querySelector<HTMLInputElement>('input[type="search"]')!;
    expect(element.querySelector(`label[for="${input.id}"]`)?.textContent).toContain('Cerca uno speaker');

    input.value = 'BORZI';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    const names = Array.from(element.querySelectorAll('ul a[href*="speakers/"]'), (anchor) =>
      anchor.getAttribute('href'),
    );
    expect(names).toEqual(['/events/speakers/stefano-borzi']);

    input.value = 'guido';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(element.querySelectorAll('ul a[href*="speakers/"]').length).toBe(0);
    expect(element.textContent).toContain('Nessuna corrispondenza');
  });
});
