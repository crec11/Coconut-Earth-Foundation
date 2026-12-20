import beforeTheFireCaptions from '../../../media/videos/before_the_fire.en.vtt?raw';
import beforeTheFireUlinganCaptions from '../../../media/videos/before_the_fire_ulingan.en.vtt?raw';
import kilnCaptions from '../../../media/videos/kiln.en.vtt?raw';
import beforeTheFirePoster from '../../assets/before-the-fire-poster.jpg';
import beforeTheFireUlinganPoster from '../../assets/before-the-fire-ulingan-poster.jpg';
import burningLog1Poster from '../../assets/burning-log-1-poster.jpg';
import burningLog2Poster from '../../assets/burning-log-2-poster.jpg';
import burningSquarePoster from '../../assets/burning-square-poster.jpg';
import kilnPoster from '../../assets/kiln-poster.jpg';

export interface Video {
  id: string;
  /** Name of the .mp4 in media/videos/, without its extension. */
  fileName: string;
  title: string;
  duration: string;
  description: string;
  /** A frame from the video itself. */
  poster: string;
  /** Contents of the matching .en.vtt file, for videos with speech. */
  captions?: string;
}

export const films: readonly Video[] = [
  {
    id: 'before-the-fire',
    fileName: 'before_the_fire',
    title: 'Before the Fire',
    duration: '3 minutes 48 seconds',
    description:
      'From forests in Africa, Asia and South America to the American cookout: why charcoal is hard to trace, and how discarded coconut shells could help. Uses illustrative images.',
    poster: beforeTheFirePoster,
    captions: beforeTheFireCaptions,
  },
  {
    id: 'before-the-fire-ulingan',
    fileName: 'before_the_fire_ulingan',
    title: 'Before the Fire: Ulingan, Manila',
    duration: '55 seconds',
    description:
      'Daily life in a Manila community where families made charcoal from scrap wood, working in the smoke.',
    poster: beforeTheFireUlinganPoster,
    captions: beforeTheFireUlinganCaptions,
  },
];

export const clips: readonly Video[] = [
  {
    id: 'kiln',
    fileName: 'kiln',
    title: 'Kiln',
    duration: '25 seconds',
    description:
      'Two charcoal logs burn one above the other inside a rounded kiln, with flames along the top of each and glowing embers below.',
    poster: kilnPoster,
    captions: kilnCaptions,
  },
  {
    id: 'burning-log-1',
    fileName: 'burning_log_1',
    title: 'Coconut-shell charcoal log, clip 1',
    duration: '37 seconds',
    description:
      'Charcoal logs stacked in a round fire bowl at night, glowing red with tall yellow flames as the camera moves around them.',
    poster: burningLog1Poster,
  },
  {
    id: 'burning-log-2',
    fileName: 'burning_log_2',
    title: 'Coconut-shell charcoal log, clip 2',
    duration: '18 seconds',
    description: 'A steady view of charcoal logs flaming in a fire bowl against a dark background.',
    poster: burningLog2Poster,
  },
  {
    id: 'burning-square',
    fileName: 'burning_square',
    title: 'Burning square briquette',
    duration: '15 seconds',
    description:
      'Dozens of square briquettes, each with a hole through the middle, glow red on a round grill with a few small flames.',
    poster: burningSquarePoster,
  },
];

/** The spoken text of a WebVTT file, one string per caption. */
export function captionText(vtt: string): string[] {
  return vtt
    .split(/\r?\n\r?\n/)
    .map((block) => block.trim().split(/\r?\n/))
    .filter(([timing]) => timing.includes('-->'))
    .map(([, ...lines]) => lines.join(' '));
}
