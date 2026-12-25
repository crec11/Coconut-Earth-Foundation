import type { SectionId } from './sectionList';

export interface NavigationGroup {
  id: string;
  label: string;
  /** A group with one page is shown as a plain link, under that page's own label. */
  pages: readonly [SectionId, ...SectionId[]];
  /** Draws a one-page group as an outlined button. */
  isAction?: boolean;
}

/** How the wide-screen navigation groups the pages in sectionList.ts. The logo links home. */
export const navigationGroups: readonly NavigationGroup[] = [
  { id: 'mission', label: 'Our mission', pages: ['why-it-matters', 'approach'] },
  { id: 'science', label: 'Science', pages: ['evidence', 'clean-air-research'] },
  { id: 'projects', label: 'Projects', pages: ['progress', 'clean-air', 'impact'] },
  { id: 'team', label: 'Team', pages: ['meet-the-team'] },
  { id: 'resources', label: 'Resources', pages: ['videos', 'downloads', 'due-diligence'] },
  { id: 'support', label: 'Support', pages: ['support'], isAction: true },
];
