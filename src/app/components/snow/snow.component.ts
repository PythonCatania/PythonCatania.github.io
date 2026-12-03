import { ChangeDetectionStrategy, Component } from '@angular/core';

const SNOWFLAKE_COUNT = 50;

@Component({
  selector: 'app-snow',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    @for (snowflake of snowflakes; track $index) {
      <span
        [style.left.%]="snowflake.left"
        [style.width.px]="snowflake.size"
        [style.height.px]="snowflake.size"
        [style.opacity]="snowflake.opacity"
        [style.animation-duration.s]="snowflake.duration"
        [style.animation-delay.s]="snowflake.delay"
      ></span>
    }
  `,
  styleUrl: './snow.component.scss',
})
export class SnowComponent {
  protected readonly snowflakes = Array.from({ length: SNOWFLAKE_COUNT }, () => ({
    left: Math.random() * 100,
    size: 3 + Math.random() * 5,
    opacity: 0.4 + Math.random() * 0.5,
    duration: 8 + Math.random() * 10,
    // negative delay, so the flakes are already spread over the page on load
    delay: -Math.random() * 18,
  }));
}
