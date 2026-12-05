import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { BASE_URL } from '../../app.config';
import { EventsService } from '../../services/events.service';
import { EventsTabsComponent } from './shared/events-tabs/events-tabs.component';

@Component({
  selector: 'app-events',
  imports: [TranslocoModule, RouterLink, EventsTabsComponent],
  templateUrl: './events.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventsComponent {
  private readonly translocoService = inject(TranslocoService);
  protected readonly baseUrl = inject(BASE_URL);
  protected readonly events = toSignal(inject(EventsService).getEvents(), { initialValue: [] });
  protected readonly activeLang = toSignal(this.translocoService.langChanges$, {
    initialValue: this.translocoService.getActiveLang(),
  });
}
