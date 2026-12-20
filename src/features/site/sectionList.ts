export type SectionId =
  | 'why-it-matters'
  | 'evidence'
  | 'meet-the-team'
  | 'approach'
  | 'progress'
  | 'clean-air'
  | 'clean-air-research'
  | 'impact'
  | 'support'
  | 'due-diligence'
  | 'downloads'
  | 'videos';

export interface SectionInfo {
  id: SectionId;
  label: string;
  summary: string;
}

/** The site's pages after the home page, in reading order. */
export const sections: readonly SectionInfo[] = [
  {
    id: 'why-it-matters',
    label: 'Why it matters',
    summary: 'How charcoal demand drives forest loss, harms health, and where coconut shells fit.',
  },
  {
    id: 'evidence',
    label: 'The evidence',
    summary: 'What laboratory tests and published research show, and what still needs proving.',
  },
  {
    id: 'meet-the-team',
    label: 'Meet the team',
    summary:
      'Captain Britt Reynolds and Skipper Eric James Leitzke, the founders behind the mission.',
  },
  {
    id: 'approach',
    label: 'Our approach',
    summary: 'The three-stage model, from local shell recovery in Thailand to careful expansion.',
  },
  {
    id: 'progress',
    label: 'Progress',
    summary:
      'The Thailand eco-factory under construction and the newly purchased California headquarters.',
  },
  {
    id: 'clean-air',
    label: 'Clean air initiative',
    summary:
      'A proposal to collect crop waste that Thai farmers now burn and turn it into charcoal in controlled plants, cutting PM2.5 pollution.',
  },
  {
    id: 'clean-air-research',
    label: 'Clean air research',
    summary:
      'Published studies on charcoal from sugarcane and other crop waste, the production process, emissions controls and a model of plant output.',
  },
  {
    id: 'impact',
    label: 'Impact',
    summary: 'The measures that will show whether the work is succeeding.',
  },
  {
    id: 'support',
    label: 'Support',
    summary: 'How contributions could fund pilot work, independent testing, and reporting.',
  },
  {
    id: 'due-diligence',
    label: 'Due diligence',
    summary: 'Safety, evidence, and contribution considerations before committing funds.',
  },
  {
    id: 'downloads',
    label: 'Downloads',
    summary: 'The one-pager and full presentation for further detail.',
  },
  {
    id: 'videos',
    label: 'Videos',
    summary: 'Short clips of the kiln and the charcoal burning.',
  },
];

export function sectionPath(id: SectionId) {
  return `/${id}`;
}
