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
  templateUrl: './speaker-profile-links.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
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
