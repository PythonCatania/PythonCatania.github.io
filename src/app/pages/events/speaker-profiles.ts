import { MeetupEvent, SpeakerProfile, SpeakerTalk } from './event.model';

interface ProfileDraft {
  name: string;
  image?: string;
  website?: string;
  linkedin?: string;
  github?: string;
  talks: SpeakerTalk[];
}

export function speakerSlug(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Case- and accent-insensitive name match, e.g. "borzi" matches "Stefano Borzì". */
export function filterSpeakers(speakers: readonly SpeakerProfile[], query: string): readonly SpeakerProfile[] {
  const needle = speakerSlug(query);
  return needle ? speakers.filter((speaker) => speaker.slug.includes(needle)) : speakers;
}

/**
 * Groups talks by speaker slug, so names differing only in accents or punctuation share one page.
 * Talks are newest first; the avatar and personal links are the newest non-empty values. Event dates are ISO strings.
 */
export function groupSpeakersByName(events: readonly MeetupEvent[]): SpeakerProfile[] {
  const newestFirst = [...events].sort((first, second) => second.date.localeCompare(first.date));
  const profiles = new Map<string, ProfileDraft>();

  for (const event of newestFirst) {
    for (const talk of event.speakers ?? []) {
      const slug = speakerSlug(talk.name);
      const profile = profiles.get(slug) ?? { name: talk.name, talks: [] };
      profile.image ??= talk.image || undefined;
      profile.website ??= talk.website || undefined;
      profile.linkedin ??= talk.linkedin || undefined;
      profile.github ??= talk.github || undefined;
      profile.talks.push({ event, talk });
      profiles.set(slug, profile);
    }
  }

  return Array.from(profiles, ([slug, profile]) => ({ slug, ...profile })).sort((first, second) =>
    first.name.localeCompare(second.name, 'it'),
  );
}
