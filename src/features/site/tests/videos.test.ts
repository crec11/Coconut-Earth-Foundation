import { describe, expect, it } from 'vitest';
import { captionText, clips, films } from '../videos';

const captioned = [...films, ...clips].filter((video) => video.captions);

function seconds(stamp: string) {
  const [hours, minutes, rest] = stamp.split(':').map(Number);
  return hours * 3600 + minutes * 60 + rest;
}

describe('captions', () => {
  it('cover every video with speech', () => {
    expect(captioned.map((video) => video.id)).toEqual([
      'before-the-fire',
      'before-the-fire-ulingan',
      'kiln',
    ]);
  });

  it.each(captioned.map((video) => [video.id, video.captions ?? '']))(
    'run in order without overlapping in %s',
    (_, vtt) => {
      expect(vtt.startsWith('WEBVTT\n')).toBe(true);
      const times = [...vtt.matchAll(/^(\S+) --> (\S+)$/gm)].flatMap((match) => [
        seconds(match[1]),
        seconds(match[2]),
      ]);
      expect(times.length).toBeGreaterThan(0);
      expect(times).toEqual([...times].sort((a, b) => a - b));
      expect(captionText(vtt)).toHaveLength(times.length / 2);
    },
  );

  it('become plain transcript text without notes or timings', () => {
    const text = captionText(films[0].captions ?? '').join(' ');

    expect(text.startsWith('Every bag of charcoal starts with a raw material. Before')).toBe(true);
    expect(text).not.toMatch(/-->|NOTE|WEBVTT/);
  });
});
