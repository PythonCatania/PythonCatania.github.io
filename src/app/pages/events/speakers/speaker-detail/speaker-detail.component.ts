import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { map } from 'rxjs';
import { EventsService } from '../../../../services/events.service';
import { SpeakerProfile } from '../../event.model';
import { EventsTabsComponent } from '../../shared/events-tabs/events-tabs.component';
import { SpeakerAvatarComponent } from '../../shared/speaker-avatar/speaker-avatar.component';
import { SpeakerLinksComponent } from '../../shared/speaker-links/speaker-links.component';
import { SpeakerProfileLinksComponent } from '../../shared/speaker-profile-links/speaker-profile-links.component';

@Component({
  selector: 'app-speaker-detail',
  imports: [
    TranslocoModule,
    RouterLink,
    EventsTabsComponent,
    SpeakerAvatarComponent,
    SpeakerLinksComponent,
    SpeakerProfileLinksComponent,
  ],
  templateUrl: './speaker-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpeakerDetailComponent {
  private readonly translocoService = inject(TranslocoService);
  private readonly slug = toSignal(inject(ActivatedRoute).paramMap.pipe(map((parameters) => parameters.get('slug'))));
  private readonly speakers = toSignal(inject(EventsService).getSpeakers());

  protected readonly activeLang = toSignal(this.translocoService.langChanges$, {
    initialValue: this.translocoService.getActiveLang(),
  });

  /** `undefined` while loading, `null` when no speaker matches the slug. */
  protected readonly speaker = computed<SpeakerProfile | null | undefined>(() => {
    const speakers = this.speakers();
    return speakers && (speakers.find((speaker) => speaker.slug === this.slug()) ?? null);
  });
}
