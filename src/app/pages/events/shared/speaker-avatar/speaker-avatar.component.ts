import { NgOptimizedImage } from '@angular/common';
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-speaker-avatar',
  imports: [NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block shrink-0' },
  template: `
    @if (source()) {
      <img
        [ngSrc]="source()!"
        [width]="size()"
        [height]="size()"
        [alt]="decorative() ? '' : name()"
        class="block shrink-0 rounded-full object-cover"
        [style.width.px]="size()"
        [style.height.px]="size()"
      />
    } @else {
      <div
        class="flex shrink-0 items-center justify-center rounded-full bg-(--color-primary)/15 font-bold text-(--color-primary-text)"
        [style.width.px]="size()"
        [style.height.px]="size()"
        [style.font-size.px]="size() * 0.45"
        aria-hidden="true"
      >
        {{ name().charAt(0) }}
      </div>
    }
  `,
})
export class SpeakerAvatarComponent {
  readonly name = input.required<string>();
  readonly image = input<string>();
  readonly size = input(40);
  /** Set when the name is already shown next to the avatar, so screen readers don't announce it twice. */
  readonly decorative = input(false, { transform: booleanAttribute });

  /** Some image file names contain spaces, which would otherwise split the generated `srcset`. */
  protected readonly source = computed(() => {
    const image = this.image();
    return image ? encodeURI(image) : undefined;
  });
}
