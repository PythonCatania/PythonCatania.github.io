import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContactButtonComponent } from './contact-button.component';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ContactButtonComponent],
  template: `<app-contact-button id="static-id" href="https://example.com" ariaLabel="Test" />`,
})
class StaticIdHostComponent {}

describe('ContactButtonComponent', () => {
  let component: ContactButtonComponent;
  let fixture: ComponentFixture<ContactButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactButtonComponent);
    fixture.componentRef.setInput('id', 'test');
    fixture.componentRef.setInput('href', 'https://example.com');
    fixture.componentRef.setInput('ariaLabel', 'Test');
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set a static id only on the link', async () => {
    const hostFixture = TestBed.createComponent(StaticIdHostComponent);
    await hostFixture.whenStable();
    const elements = (hostFixture.nativeElement as HTMLElement).querySelectorAll('[id="static-id"]');
    expect(Array.from(elements, (element) => element.tagName)).toEqual(['A']);
  });
});
