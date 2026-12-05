import { MeetupEvent, SpeakerProfile, SpeakerTalk } from './event.model';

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
 * Talks are newest first and the avatar is the newest non-empty image; event dates are ISO strings.
 */
export function groupSpeakersByName(events: readonly MeetupEvent[]): SpeakerProfile[] {
  const newestFirst = [...events].sort((first, second) => second.date.localeCompare(first.date));
  const profiles = new Map<string, { name: string; image?: string; talks: SpeakerTalk[] }>();

  for (const event of newestFirst) {
    for (const talk of event.speakers ?? []) {
      const slug = speakerSlug(talk.name);
      const profile = profiles.get(slug) ?? { name: talk.name, talks: [] };
      profile.image ??= talk.image || undefined;
      profile.talks.push({ event, talk });
      profiles.set(slug, profile);
    }
  }

  return Array.from(profiles, ([slug, profile]) => ({ slug, ...profile })).sort((first, second) =>
    first.name.localeCompare(second.name, 'it'),
  );
}
