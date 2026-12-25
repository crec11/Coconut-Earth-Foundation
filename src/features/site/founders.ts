import captainBrittPhoto from '../../assets/captain-britt-reynolds-coconut-earth-foundation.jpg';
import ericPhoto from '../../assets/eric-james-leitzke-coconut-earth-foundation.jpg';
import chrisPhoto from '../../assets/chris-crellin-coconut-earth-foundation.jpg';
import famelaPhoto from '../../assets/famela-ramos-coconut-earth-foundation.jpg';
import lindseyPhoto from '../../assets/lindsey-kat-leitzke-coconut-earth-foundation.jpg';
import thomasPhoto from '../../assets/thomas-ichim-coconut-earth-foundation.jpg';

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
  /** Biography, one string per paragraph. The first paragraph also describes the person to search engines. */
  bio: readonly string[];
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
    bio: [
      'Britt Reynolds is co-founder of Coconut Earth Foundation. He grew up around boats in Mission Beach, San Diego, and at 25 set sail from the United States on a seven-year voyage that gave him a lasting appreciation for coastal communities, different cultures and the natural world.',
      'Britt later settled in Thailand, where he ran a boat charter company. A love of outdoor cooking led him to handcraft a clay barbecue, which grew into a company manufacturing ceramic kamado-style grills. That work introduced him to charcoal made from discarded coconut shells, and he set up a small facility in Thailand to produce it without harvested wood.',
      "Today he is back in Thailand helping advance the Foundation's plans for cleaner coconut-shell charcoal production. His goal is simple: stop cutting down trees for charcoal.",
    ],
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
    bio: [
      'Skipper Eric James Leitzke contributes investment and operations experience to Coconut Earth Foundation.',
    ],
    photo: ericPhoto,
    photoAlt:
      'Skipper Eric James Leitzke, co-founder of Coconut Earth Foundation, surfing a breaking wave',
    photoWidth: 620,
    photoHeight: 775,
  },
] as const satisfies readonly Founder[];

export interface TeamMember {
  /** Anchor id on the team page. */
  id: string;
  name: string;
  role: string;
  /** Biography, one string per paragraph. */
  bio: readonly string[];
  photo: string;
  photoAlt: string;
  photoWidth: number;
  photoHeight: number;
  /** Who published the photo, shown beneath it when it is not the Foundation's own. */
  photoCredit?: string;
}

export const boardMembers: readonly TeamMember[] = [
  {
    id: 'famela-ramos',
    name: 'Famela Ramos',
    role: 'Board member',
    bio: [
      "Famela Ramos is a nurse, patient advocate, and former political candidate from Chula Vista, California. In 2020, she ran as a Republican for the U.S. House in California's then-53rd Congressional District. She also ran in two nonpartisan Chula Vista Elementary School District board elections, seeking the Area 3 seat in 2018 and the Area 2 seat in 2020.",
      'Ramos began her career in pediatric and hospice nursing before moving into clinical trial design and management in biotechnology. She founded the Right to Try Foundation in 2019 to support patient access to investigational treatments. In 2020, Therapeutic Solutions International appointed her vice president of business development.',
    ],
    photo: famelaPhoto,
    photoAlt: 'Portrait of Famela Ramos, board member of Coconut Earth Foundation',
    photoWidth: 250,
    photoHeight: 450,
    photoCredit: 'Photo published by Ballotpedia',
  },
  {
    id: 'lindsey-kat-leitzke',
    name: 'Lindsey Kat Leitzke',
    role: 'Board member · Head of Administration',
    bio: [
      'Lindsey Kat Leitzke serves as Head of Administration for the Coconut Earth Foundation. She brings a lifelong connection to the Earth to her work, shaped by her relationship with trees and her experience with farming, including urban farming.',
      'A mother and an empath, Lindsey leads with intuition and compassion. She describes her deep connection with trees as a form of communication. That same attentiveness guides how she cares for people and plants.',
      'Those who know Lindsey put it simply: everything she touches grows.',
    ],
    photo: lindseyPhoto,
    photoAlt:
      'Portrait of Lindsey Kat Leitzke, board member and Head of Administration of Coconut Earth Foundation',
    photoWidth: 480,
    photoHeight: 660,
  },
  {
    id: 'thomas-ichim',
    name: 'Thomas E. Ichim, Ph.D.',
    role: 'Board member',
    bio: [
      'Dr. Thomas E. Ichim is a biotechnology executive and immunology researcher. He serves as president and chief scientific officer of Immorta Bio, where he leads research and development in regenerative medicine and immunotherapy for age-related diseases.',
      'Ichim previously held executive leadership roles at Medistem, where he helped advance a stem cell therapy program through early development and into clinical testing. He founded Immune Advisors and held founding scientific leadership roles at Batu Biologics and Regen BioPharma. He has authored or co-authored peer-reviewed research and co-edited textbooks on RNA interference and immuno-oncology.',
      'Ichim holds a Ph.D. in immunology, an M.Sc. in microbiology and immunology from the University of Western Ontario, and a B.Sc. in biology from the University of Waterloo.',
    ],
    photo: thomasPhoto,
    photoAlt: 'Portrait of Thomas E. Ichim, Ph.D., board member of Coconut Earth Foundation',
    photoWidth: 480,
    photoHeight: 480,
    photoCredit: 'Photo published by Immorta Bio',
  },
];

export const contributors: readonly TeamMember[] = [
  {
    id: 'chris-crellin',
    name: 'Chris Crellin',
    role: 'Technology Advisor',
    bio: [
      'Chris Crellin is a Principal Enterprise Architect and technology advisor based in San Diego, California, with over a decade of experience in software engineering, data architecture and enterprise technology, primarily within the financial services industry.',
      'Originally from the United Kingdom, Chris holds a postgraduate degree in Economics and Econometrics from the University of Manchester. His career has spanned Manchester, London and the United States.',
      'At Coconut Earth Foundation, Chris brings a data-driven approach to technology, helping support digital infrastructure, transparent reporting and the communication of scientific research and environmental outcomes. He is passionate about using technology to solve complex problems and support practical, scalable solutions.',
    ],
    photo: chrisPhoto,
    photoAlt:
      'Chris Crellin, technology and data advisor to Coconut Earth Foundation, smiling outdoors with palm trees and the ocean behind him',
    photoWidth: 480,
    photoHeight: 526,
  },
];
