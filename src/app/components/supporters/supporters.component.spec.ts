import { TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { SupportersComponent } from './supporters.component';

describe('SupportersComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        TranslocoTestingModule.forRoot({
          langs: {
            it: { supporters: { title: 'Sostenitori', groups: { networks: 'Reti', mediaPartners: 'Media Partner', communityPartners: 'Community Partner' } } },
            en: { supporters: { title: 'Supporters', groups: { networks: 'Networks', mediaPartners: 'Media Partners', communityPartners: 'Community Partners' } } },
          },
          translocoConfig: { defaultLang: 'it' },
        }),
      ],
    });
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(SupportersComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should list the partners in the second row', () => {
    const fixture = TestBed.createComponent(SupportersComponent);
    fixture.detectChanges();
    const lists = (fixture.nativeElement as HTMLElement).querySelectorAll('ul');
    const links = Array.from(lists[1].querySelectorAll('a'), (anchor) => anchor.getAttribute('href'));
    expect(lists.length).toBe(2);
    expect(links).toEqual([
      'https://eventitech.it/',
      'https://www.coderful.io/',
      'https://paradigma.me/',
      'https://creationdose.com/it/',
      'https://gdg.community.dev/gdg-catania/',
    ]);
  });
});
