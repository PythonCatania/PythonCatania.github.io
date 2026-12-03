import { TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { MeetupComponent } from './meetup.component';

describe('MeetupComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        MeetupComponent,
        TranslocoTestingModule.forRoot({
          langs: { it: {} },
          translocoConfig: { availableLangs: ['it'], defaultLang: 'it' },
        }),
      ],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(MeetupComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should link to a Meetup event or to the group page', async () => {
    const fixture = TestBed.createComponent(MeetupComponent);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const link = compiled.querySelector<HTMLAnchorElement>('#meetup-link');
    // group page or any group's event, locale prefix like /it-IT/ optional, recurring event ids have letters
    expect(link?.href).toMatch(
      /^https?:\/\/(www\.)?meetup\.com\/([a-z]{2}(-[a-z]+)?\/)?(python-catania|[^/]+\/events\/\w+)\/?([?#].*)?$/i,
    );
  });
});
