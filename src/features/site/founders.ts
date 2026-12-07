import captainBrittPhoto from '../../assets/captain-britt-reynolds-coconut-earth-foundation.jpg';
import ericPhoto from '../../assets/eric-james-leitzke-coconut-earth-foundation.jpg';

export interface Founder {
  /** Anchor id on the team section, also used to identify the person in structured data. */
  id: string;
  /** Name as shown on the site. */
  displayName: string;
  /** Legal name, used as the main name for search engines. */
  name: string;
  /** Other names people may search for. */
  alternateNames: readonly string[];
  role: string;
  bio: string;
  photo: string;
  photoAlt: string;
  /** Intrinsic photo size in pixels, so the browser can reserve space before it loads. */
  photoWidth: number;
  photoHeight: number;
}

export const founders = [
  {
    id: 'captain-britt-reynolds',
    displayName: 'Captain Britt Reynolds',
    name: 'Britt Reynolds',
    alternateNames: ['Captain Britt Reynolds'],
    role: 'Co-founder',
    bio: 'Captain Britt Reynolds contributes international relationships and hands-on product experience to the founding team.',
    photo: captainBrittPhoto,
    photoAlt:
      'Captain Britt Reynolds, co-founder of Coconut Earth Foundation, beside a coconut-shell charcoal product display',
    photoWidth: 760,
    photoHeight: 960,
  },
  {
    id: 'eric-james-leitzke',
    displayName: 'Skipper Eric James Leitzke',
    name: 'Eric James Leitzke',
    alternateNames: ['Skipper Eric James Leitzke', 'Eric Leitzke'],
    role: 'Co-founder',
    bio: 'Skipper Eric James Leitzke contributes investment and operations experience to Coconut Earth Foundation.',
    photo: ericPhoto,
    photoAlt:
      'Skipper Eric James Leitzke, co-founder of Coconut Earth Foundation, surfing a breaking wave',
    photoWidth: 620,
    photoHeight: 775,
  },
] as const satisfies readonly Founder[];
