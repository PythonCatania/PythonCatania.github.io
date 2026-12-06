import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IconGithubComponent } from '../../../../components/shared/icons/icon-github/icon-github.component';
import { IconGlobeComponent } from '../../../../components/shared/icons/icon-globe/icon-globe.component';
import { IconLinkedinComponent } from '../../../../components/shared/icons/icon-linkedin/icon-linkedin.component';
import { SpeakerProfile } from '../../event.model';

interface ProfileLink {
  readonly href: string;
  readonly label: string;
  readonly icon: 'globe' | 'linkedin' | 'github';
}

@Component({
  selector: 'app-speaker-profile-links',
  imports: [IconGithubComponent, IconGlobeComponent, IconLinkedinComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (links().length > 0) {
      <ul class="mt-2 flex list-none gap-3 p-0">
        @for (link of links(); track link.icon) {
          <li>
            <a
              [href]="link.href"
              target="_blank"
              rel="noopener"
              [attr.aria-label]="link.label"
              [title]="link.label"
              class="flex text-xl text-(--color-muted) transition-colors hover:text-(--color-primary-text)"
            >
              @switch (link.icon) {
                @case ('globe') {
                  <app-icon-globe />
                }
                @case ('linkedin') {
                  <app-icon-linkedin />
                }
                @case ('github') {
                  <app-icon-github />
                }
              }
            </a>
          </li>
        }
      </ul>
    }
  `,
})
export class SpeakerProfileLinksComponent {
  readonly speaker = input.required<SpeakerProfile>();

  protected readonly links = computed(() => {
    const speaker = this.speaker();
    const candidates: { href?: string; label: string; icon: ProfileLink['icon'] }[] = [
      { href: speaker.website, label: 'Website', icon: 'globe' },
      { href: speaker.linkedin, label: 'LinkedIn', icon: 'linkedin' },
      { href: speaker.github, label: 'GitHub', icon: 'github' },
    ];
    return candidates.filter((link): link is ProfileLink => !!link.href);
  });
}
