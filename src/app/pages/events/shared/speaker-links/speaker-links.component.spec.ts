import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SpeakerLinksComponent } from './speaker-links.component';

describe('SpeakerLinksComponent', () => {
  let fixture: ComponentFixture<SpeakerLinksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SpeakerLinksComponent] }).compileComponents();
    fixture = TestBed.createComponent(SpeakerLinksComponent);
  });

  function renderedLinks(): { href: string | null; label: string | undefined }[] {
    const anchors = (fixture.nativeElement as HTMLElement).querySelectorAll('a');
    return Array.from(anchors, (anchor) => ({
      href: anchor.getAttribute('href'),
      label: anchor.lastChild?.textContent?.trim(),
    }));
  }

  it('should render only the links that are present, in a stable order', () => {
    fixture.componentRef.setInput('talk', {
      name: 'Stefano',
      topic: 'Argomento',
      topicEn: 'Topic',
      demo: 'https://demo',
      slide: 'https://slides',
      project2: 'https://code',
    });
    fixture.detectChanges();
    expect(renderedLinks()).toEqual([
      { href: 'https://slides', label: 'Slides' },
      { href: 'https://code', label: 'Code' },
      { href: 'https://demo', label: 'Demo' },
    ]);
  });

  it('should show the GitHub icon only for GitHub repositories', () => {
    fixture.componentRef.setInput('talk', {
      name: 'Stefano',
      topic: 'Argomento',
      topicEn: 'Topic',
      project: 'https://github.com/owner/repo',
      project2: 'https://codeberg.org/owner/repo',
    });
    fixture.detectChanges();
    const anchors = (fixture.nativeElement as HTMLElement).querySelectorAll('a');
    expect(Array.from(anchors, (anchor) => !!anchor.querySelector('app-icon-github'))).toEqual([true, false]);
  });

  it('should render nothing without links', () => {
    fixture.componentRef.setInput('talk', { name: 'Stefano', topic: 'Argomento', topicEn: 'Topic' });
    fixture.detectChanges();
    expect(renderedLinks()).toEqual([]);
  });
});
