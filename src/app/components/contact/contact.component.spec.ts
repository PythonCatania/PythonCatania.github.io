import { TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ContactComponent,
        TranslocoTestingModule.forRoot({
          langs: { it: {} },
          translocoConfig: { availableLangs: ['it'], defaultLang: 'it' },
        }),
      ],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should render all contact groups', async () => {
    const fixture = TestBed.createComponent(ContactComponent);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('app-contact-group').length).toBe(3);
  });

  it('should link to the Telegram chat, the Telegram channel and the LinkedIn page', async () => {
    const fixture = TestBed.createComponent(ContactComponent);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('a#telegram')?.getAttribute('href')).toBe('https://t.me/pythoncatania');
    expect(compiled.querySelector('a#telegram-channel')?.getAttribute('href')).toBe('https://t.me/python_catania');
    expect(compiled.querySelector('a#linkedin')?.getAttribute('href')).toBe(
      'https://www.linkedin.com/company/python-catania/',
    );
  });
});
