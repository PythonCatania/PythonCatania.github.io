import { TestBed } from '@angular/core/testing';
import { PartnerListComponent } from './partner-list.component';

describe('PartnerListComponent', () => {
  it('should link to all the partners', async () => {
    const fixture = TestBed.createComponent(PartnerListComponent);
    await fixture.whenStable();
    const anchors = (fixture.nativeElement as HTMLElement).querySelectorAll('a');
    expect(Array.from(anchors, (anchor) => anchor.getAttribute('href'))).toEqual([
      'https://eventitech.it/',
      'https://www.coderful.io/',
      'https://paradigma.me/',
      'https://creationdose.com/it/',
      'https://gdg.community.dev/gdg-catania/',
    ]);
  });
});
