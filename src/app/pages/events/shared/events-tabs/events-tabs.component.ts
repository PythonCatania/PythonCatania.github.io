import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';

@Component({
  selector: 'app-events-tabs',
  imports: [RouterLink, RouterLinkActive, TranslocoModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="mb-8 flex justify-center" [attr.aria-label]="'events.sections' | transloco">
      <ul class="m-0 flex list-none gap-1 rounded-(--radius) border border-(--border) bg-(--surface) p-1">
        @for (tab of tabs; track tab.path) {
          <li>
            <a
              [routerLink]="tab.path"
              routerLinkActive="font-semibold"
              [routerLinkActiveOptions]="{ exact: tab.exact }"
              ariaCurrentWhenActive="page"
              class="block rounded-[calc(var(--radius)-2px)] px-4 py-2 text-inherit no-underline transition-colors hover:bg-(--bg) aria-[current=page]:bg-(--color-primary) aria-[current=page]:text-white"
              >{{ tab.label | transloco }}</a
            >
          </li>
        }
      </ul>
    </nav>
  `,
})
export class EventsTabsComponent {
  protected readonly tabs = [
    { path: '/events', label: 'events.title', exact: true },
    { path: '/events/speakers', label: 'events.speakers', exact: false },
  ] as const;
}
