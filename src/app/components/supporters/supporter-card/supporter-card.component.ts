import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ButtonVariant, ContactButtonComponent } from '../../contact/contact-button/contact-button.component';

@Component({
  selector: 'app-supporter-card',
  imports: [ContactButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'flex flex-col items-center gap-4' },
  template: `
    <div
      class="flex h-24 w-24 items-center justify-center rounded-(--radius) border border-(--border) bg-(--surface) text-5xl"
    >
      <ng-content select="[logo]" />
    </div>
    <app-contact-button [id]="linkId()" [href]="href()" [ariaLabel]="name()" [variant]="variant()">
      <ng-content />
    </app-contact-button>
  `,
})
export class SupporterCardComponent {
  readonly linkId = input.required<string>();
  readonly href = input.required<string>();
  readonly name = input.required<string>();
  readonly variant = input<ButtonVariant>('neutral-outline');
}
