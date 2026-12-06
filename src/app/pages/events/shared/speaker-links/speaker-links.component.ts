import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IconGithubComponent } from '../../../../components/shared/icons/icon-github/icon-github.component';
import { IconGlobeComponent } from '../../../../components/shared/icons/icon-globe/icon-globe.component';
import { Speaker } from '../../event.model';

interface TalkLink {
  readonly href: string;
  readonly label: string;
  readonly icon: 'slide' | 'paper' | 'github' | 'globe';
  readonly primary: boolean;
}

@Component({
  selector: 'app-speaker-links',
  imports: [IconGithubComponent, IconGlobeComponent],
  templateUrl: './speaker-links.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpeakerLinksComponent {
  readonly talk = input.required<Speaker>();

  protected readonly links = computed(() => {
    const talk = this.talk();
    const candidates: { href?: string; label: string; icon: TalkLink['icon']; primary: boolean }[] = [
      { href: talk.slide, label: 'Slides', icon: 'slide', primary: false },
      { href: talk.paper, label: 'Paper', icon: 'paper', primary: false },
      { href: talk.project, label: 'Project', icon: repositoryIcon(talk.project), primary: true },
      { href: talk.project2, label: 'Code', icon: repositoryIcon(talk.project2), primary: true },
      { href: talk.demo, label: 'Demo', icon: 'globe', primary: false },
    ];
    return candidates.filter((link): link is TalkLink => !!link.href);
  });
}

function repositoryIcon(href: string | undefined): TalkLink['icon'] {
  return href?.startsWith('https://github.com/') ? 'github' : 'globe';
}
