import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SupporterCardComponent } from './supporter-card.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SupporterCardComponent],
  template: `
    <app-supporter-card linkId="test" href="https://example.com" name="Test supporter">
      <span logo>logo</span>label
    </app-supporter-card>
  `,
})
class TestHostComponent {}

describe('SupporterCardComponent', () => {
  it('should render the logo in the box and the label in the link', async () => {
    const fixture = TestBed.createComponent(TestHostComponent);
    await fixture.whenStable();
    const card = (fixture.nativeElement as HTMLElement).querySelector('app-supporter-card');
    const link = card?.querySelector('app-contact-button a');
    expect(card?.querySelector('div')?.textContent?.trim()).toBe('logo');
    expect(link?.textContent?.trim()).toBe('label');
    expect(link?.id).toBe('test');
    expect(link?.getAttribute('href')).toBe('https://example.com');
    expect(link?.getAttribute('aria-label')).toBe('Test supporter');
  });
});
