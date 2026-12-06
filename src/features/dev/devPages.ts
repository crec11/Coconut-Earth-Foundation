import type { HomeTabId } from '../home/homeTabs';

export interface DevPageInfo {
  id: HomeTabId;
  label: string;
  summary: string;
}

export const devBasePath = '/dev';

export const devPages: readonly DevPageInfo[] = [
  {
    id: 'overview',
    label: 'Overview',
    summary: 'Who is behind the Foundation and what it aims to achieve.',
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
];

export function devPagePath(id: HomeTabId) {
  return `${devBasePath}/${id}`;
}
