import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { BASE_URL } from '../app.config';
import { MeetupEvent, SpeakerProfile } from '../pages/events/event.model';
import { groupSpeakersByName } from '../pages/events/speaker-profiles';

@Injectable({ providedIn: 'root' })
export class EventsService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(BASE_URL);

  getEvents(): Observable<MeetupEvent[]> {
    return this.http.get<MeetupEvent[]>(`${this.baseUrl}/data/events.json`);
  }

  getSpeakers(): Observable<SpeakerProfile[]> {
    return this.getEvents().pipe(map(groupSpeakersByName));
  }
}
