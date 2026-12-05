import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { EventsTabsComponent } from './events-tabs.component';

@Component({ template: '' })
class EmptyComponent {}

describe('EventsTabsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        EventsTabsComponent,
        TranslocoTestingModule.forRoot({
          langs: { it: { events: { title: 'Eventi', speakers: 'Speaker', sections: 'Sezioni' } } },
          translocoConfig: { availableLangs: ['it'], defaultLang: 'it' },
          preloadLangs: true,
        }),
      ],
      providers: [
        provideRouter([
          { path: 'events', component: EmptyComponent },
          { path: 'events/speakers', component: EmptyComponent },
          { path: 'events/speakers/:slug', component: EmptyComponent },
        ]),
      ],
    }).compileComponents();
  });

  async function currentTabs(url: string): Promise<(string | undefined)[]> {
    await TestBed.inject(Router).navigateByUrl(url);
    const fixture = TestBed.createComponent(EventsTabsComponent);
    await fixture.whenStable();
    const current = (fixture.nativeElement as HTMLElement).querySelectorAll('a[aria-current="page"]');
    return Array.from(current, (anchor) => anchor.textContent?.trim());
  }

  it('should mark the events tab as current on the events list', async () => {
    expect(await currentTabs('/events')).toEqual(['Eventi']);
  });

  it('should keep the speakers tab current on a speaker page', async () => {
    expect(await currentTabs('/events/speakers/stefano-borzi')).toEqual(['Speaker']);
  });
});
