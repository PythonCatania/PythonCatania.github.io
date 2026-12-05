import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';
import { EventsService } from '../../../services/events.service';
import { EventsTabsComponent } from '../shared/events-tabs/events-tabs.component';
import { SpeakerAvatarComponent } from '../shared/speaker-avatar/speaker-avatar.component';
import { filterSpeakers } from '../speaker-profiles';

@Component({
  selector: 'app-speakers',
  imports: [TranslocoModule, RouterLink, EventsTabsComponent, SpeakerAvatarComponent],
  templateUrl: './speakers.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpeakersComponent {
  protected readonly speakers = toSignal(inject(EventsService).getSpeakers(), { initialValue: [] });
  protected readonly query = signal('');
  protected readonly filteredSpeakers = computed(() => filterSpeakers(this.speakers(), this.query()));
}
