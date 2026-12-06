export interface Speaker {
  readonly name: string;
  readonly image?: string;
  readonly topic: string;
  readonly topicEn: string;
  readonly slide?: string;
  readonly project?: string;
  readonly project2?: string;
  readonly paper?: string;
  readonly demo?: string;
  /** Personal links of the speaker, not of the talk: set them on any one of the speaker's talks. */
  readonly website?: string;
  readonly linkedin?: string;
  readonly github?: string;
}

export interface MeetupEvent {
  readonly id: number;
  readonly title: string;
  readonly date: string;
  readonly image?: string;
  readonly description: string;
  readonly descriptionEn: string;
  readonly fullDescription: string;
  readonly fullDescriptionEn: string;
  readonly attendees: number;
  readonly url: string;
  readonly videos?: { id: string; title: string }[];
  readonly gallery: string[];
  readonly speakers: Speaker[];
}

export interface SpeakerTalk {
  readonly event: MeetupEvent;
  readonly talk: Speaker;
}

export interface SpeakerProfile {
  readonly slug: string;
  readonly name: string;
  readonly image?: string;
  readonly website?: string;
  readonly linkedin?: string;
  readonly github?: string;
  readonly talks: readonly SpeakerTalk[];
}
