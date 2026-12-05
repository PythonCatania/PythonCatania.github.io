import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { BASE_URL } from '../../../app.config';
import { LightboxComponent } from '../../../components/shared/lightbox/lightbox.component';
import { EventsService } from '../../../services/events.service';
import { MeetupEvent } from '../event.model';
import { SpeakerAvatarComponent } from '../shared/speaker-avatar/speaker-avatar.component';
import { SpeakerLinksComponent } from '../shared/speaker-links/speaker-links.component';

@Component({
  selector: 'app-event-detail',
  imports: [TranslocoModule, RouterLink, LightboxComponent, SpeakerAvatarComponent, SpeakerLinksComponent],
  templateUrl: './event-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventDetailComponent {
  private readonly eventsService = inject(EventsService);
  private readonly route = inject(ActivatedRoute);
  private readonly translocoService = inject(TranslocoService);
  protected readonly baseUrl = inject(BASE_URL);

  protected readonly event = signal<MeetupEvent | null>(null);
  protected readonly lightboxIndex = signal<number | null>(null);
  protected readonly activeLang = toSignal(this.translocoService.langChanges$, {
    initialValue: this.translocoService.getActiveLang(),
  });

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.eventsService.getEvents().subscribe((events) => {
      const found = events.find((event) => event.id === id) ?? null;
      this.event.set(found);
    });
  }

  protected videoThumbnail(videoId: string): string {
    return `${this.baseUrl}/images/youtube/${videoId.split('?')[0]}.jpg`;
  }

  protected videoWatchUrl(videoId: string): string {
    const [id, params] = videoId.split('?');
    return params ? `https://www.youtube.com/watch?v=${id}&${params}` : `https://www.youtube.com/watch?v=${id}`;
  }

  protected openLightbox(index: number): void {
    this.lightboxIndex.set(index);
  }
}
