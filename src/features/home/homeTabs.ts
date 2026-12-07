import type { TabItem } from '../../components/ui/Tabs';

export const homeTabs = [
  { id: 'meet-the-team', label: 'Meet the team' },
  { id: 'approach', label: 'Our approach' },
  { id: 'progress', label: 'Progress' },
  { id: 'impact', label: 'Impact' },
  { id: 'support', label: 'Support' },
  { id: 'due-diligence', label: 'Due diligence' },
  { id: 'downloads', label: 'Downloads' },
] as const satisfies readonly TabItem<string>[];

export type HomeTabId = (typeof homeTabs)[number]['id'];
