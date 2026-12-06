import { MeetupEvent, Speaker } from './event.model';
import { filterSpeakers, groupSpeakersByName, speakerSlug } from './speaker-profiles';

function buildEvent(id: number, date: string, speakers: Speaker[]): MeetupEvent {
  return {
    id,
    title: `Event ${id}`,
    date,
    description: '',
    descriptionEn: '',
    fullDescription: '',
    fullDescriptionEn: '',
    attendees: 0,
    url: `https://www.meetup.com/events/${id}/`,
    gallery: [],
    speakers,
  };
}

describe('speakerSlug', () => {
  it('should strip accents and join words with dashes', () => {
    expect(speakerSlug('Stefano Borzì')).toBe('stefano-borzi');
    expect(speakerSlug('Davide Pantò')).toBe('davide-panto');
    expect(speakerSlug('Salvatore Sanfilippo (antirez)')).toBe('salvatore-sanfilippo-antirez');
    expect(speakerSlug('  Flavia ')).toBe('flavia');
  });
});

describe('groupSpeakersByName', () => {
  const events = [
    buildEvent(1, '2024-02-01', [{ name: 'Zoe', image: '/old.jpeg', topic: 'Vecchio', topicEn: 'Old' }]),
    buildEvent(3, '2026-10-21', [
      { name: 'Zoe', image: '', topic: 'Nuovo', topicEn: 'New', slide: 'https://slides' },
      { name: 'Andrea', topic: 'Altro', topicEn: 'Other' },
    ]),
    buildEvent(2, '2025-05-16', [{ name: 'Zoe', image: '/recent.jpeg', topic: 'Medio', topicEn: 'Middle' }]),
  ];

  it('should sort speakers alphabetically', () => {
    expect(groupSpeakersByName(events).map((speaker) => speaker.name)).toEqual(['Andrea', 'Zoe']);
  });

  it('should list each speaker talks newest first', () => {
    const zoe = groupSpeakersByName(events).find((speaker) => speaker.slug === 'zoe');
    expect(zoe?.talks.map((entry) => entry.event.id)).toEqual([3, 2, 1]);
    expect(zoe?.talks[0].talk.slide).toBe('https://slides');
  });

  it('should use the most recent non-empty image', () => {
    const [andrea, zoe] = groupSpeakersByName(events);
    expect(zoe.image).toBe('/recent.jpeg');
    expect(andrea.image).toBeUndefined();
  });

  it('should take each personal link from whichever talk sets it, newest first', () => {
    const [andrea] = groupSpeakersByName([
      buildEvent(1, '2024-02-01', [
        { name: 'Andrea', topic: '', topicEn: '', github: 'https://github.com/old', linkedin: 'https://linkedin' },
      ]),
      buildEvent(2, '2025-05-16', [
        { name: 'Andrea', topic: '', topicEn: '', github: 'https://github.com/new', website: '' },
      ]),
    ]);
    expect([andrea.website, andrea.linkedin, andrea.github]).toEqual([
      undefined,
      'https://linkedin',
      'https://github.com/new',
    ]);
  });

  it('should tolerate events without speakers', () => {
    expect(groupSpeakersByName([buildEvent(4, '2026-12-04', [])])).toEqual([]);
  });
});

describe('filterSpeakers', () => {
  const speakers = groupSpeakersByName([
    buildEvent(1, '2025-01-01', [
      { name: 'Stefano Borzì', topic: '', topicEn: '' },
      { name: 'Andrea Modica', topic: '', topicEn: '' },
    ]),
  ]);
  const names = (query: string) => filterSpeakers(speakers, query).map((speaker) => speaker.name);

  it('should match ignoring case and accents', () => {
    expect(names('borzi')).toEqual(['Stefano Borzì']);
    expect(names('BORZÌ')).toEqual(['Stefano Borzì']);
    expect(names('stefano borzi')).toEqual(['Stefano Borzì']);
  });

  it('should return every speaker for a blank query', () => {
    expect(names('  ')).toEqual(['Andrea Modica', 'Stefano Borzì']);
  });

  it('should return nothing when no name matches', () => {
    expect(names('guido')).toEqual([]);
  });
});
