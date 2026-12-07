import type { HomeTabId } from '../home/homeTabs';

export type DevPageId = 'why-it-matters' | 'evidence' | 'videos' | HomeTabId;

export interface DevPageInfo {
  id: DevPageId;
  label: string;
  summary: string;
}

export const devBasePath = '/dev';

export const devPages: readonly DevPageInfo[] = [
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
    summary: 'What is reported to be underway in Thailand, and what is still proposed.',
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

export function devPagePath(id: DevPageId) {
  return `${devBasePath}/${id}`;
}
