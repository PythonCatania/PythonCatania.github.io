import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SpeakerProfileLinksComponent } from './speaker-profile-links.component';

describe('SpeakerProfileLinksComponent', () => {
  let fixture: ComponentFixture<SpeakerProfileLinksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SpeakerProfileLinksComponent] }).compileComponents();
    fixture = TestBed.createComponent(SpeakerProfileLinksComponent);
  });

  function renderedAnchors(): HTMLAnchorElement[] {
    return Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('a'));
  }

  it('should render only the links that are present, opening them in a new tab', () => {
    fixture.componentRef.setInput('speaker', {
      slug: 'stefano-borzi',
      name: 'Stefano Borzì',
      github: 'https://github.com/Helias',
      website: 'https://stefanoborzi.dev',
      talks: [],
    });
    fixture.detectChanges();
    const anchors = renderedAnchors();
    expect(anchors.map((anchor) => [anchor.getAttribute('href'), anchor.getAttribute('aria-label')])).toEqual([
      ['https://stefanoborzi.dev', 'Website'],
      ['https://github.com/Helias', 'GitHub'],
    ]);
    for (const anchor of anchors) {
      expect(anchor.target).toBe('_blank');
      expect(anchor.rel).toBe('noopener');
    }
  });

  it('should render nothing without links', () => {
    fixture.componentRef.setInput('speaker', { slug: 'zoe', name: 'Zoe', talks: [] });
    fixture.detectChanges();
    expect(renderedAnchors()).toEqual([]);
    expect((fixture.nativeElement as HTMLElement).querySelector('ul')).toBeNull();
  });
});
