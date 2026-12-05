import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SpeakerAvatarComponent } from './speaker-avatar.component';

describe('SpeakerAvatarComponent', () => {
  let fixture: ComponentFixture<SpeakerAvatarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SpeakerAvatarComponent] }).compileComponents();
    fixture = TestBed.createComponent(SpeakerAvatarComponent);
    fixture.componentRef.setInput('name', 'Stefano');
  });

  it('should render the image when there is one', () => {
    fixture.componentRef.setInput('image', '/images/stefano.jpeg');
    fixture.detectChanges();
    const image = (fixture.nativeElement as HTMLElement).querySelector('img');
    expect(image?.getAttribute('alt')).toBe('Stefano');
  });

  it('should encode spaces in the image path', () => {
    fixture.componentRef.setInput('image', '/images/Luca Marturana.jpeg');
    fixture.detectChanges();
    const image = (fixture.nativeElement as HTMLElement).querySelector('img');
    expect(image?.getAttribute('src')).toContain('/images/Luca%20Marturana.jpeg');
  });

  it('should use an empty alt when decorative', () => {
    fixture.componentRef.setInput('image', '/images/stefano.jpeg');
    fixture.componentRef.setInput('decorative', true);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('img')?.getAttribute('alt')).toBe('');
  });

  it('should fall back to the first letter of the name', () => {
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('img')).toBeNull();
    expect(element.textContent?.trim()).toBe('S');
  });
});
