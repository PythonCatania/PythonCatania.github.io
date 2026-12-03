import { TestBed } from '@angular/core/testing';
import { SnowComponent } from './snow.component';

describe('SnowComponent', () => {
  it('should render the snowflakes hidden from assistive technologies', () => {
    const fixture = TestBed.createComponent(SnowComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelectorAll('span').length).toBe(50);
    expect(element.getAttribute('aria-hidden')).toBe('true');
  });
});
