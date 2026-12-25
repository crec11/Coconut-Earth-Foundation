import type { ReactNode } from 'react';
import { sections } from './sectionList';
import type { SectionId } from './sectionList';
import { ApproachSection } from './sections/ApproachSection';
import { CleanAirResearchSection } from './sections/CleanAirResearchSection';
import { CleanAirSection } from './sections/CleanAirSection';
import { DownloadsSection } from './sections/DownloadsSection';
import { DueDiligenceSection } from './sections/DueDiligenceSection';
import { EvidenceSection } from './sections/EvidenceSection';
import { ImpactSection } from './sections/ImpactSection';
import { MeetTheTeamSection } from './sections/MeetTheTeamSection';
import { ProgressSection } from './sections/ProgressSection';
import { SupportSection } from './sections/SupportSection';
import { VideosSection } from './sections/VideosSection';
import { WhyItMattersSection } from './sections/WhyItMattersSection';

const content: Record<SectionId, ReactNode> = {
  'why-it-matters': <WhyItMattersSection />,
  evidence: <EvidenceSection />,
  'meet-the-team': <MeetTheTeamSection />,
  approach: <ApproachSection />,
  progress: <ProgressSection />,
  'clean-air': <CleanAirSection />,
  'clean-air-research': <CleanAirResearchSection />,
  impact: <ImpactSection />,
  support: <SupportSection />,
  'due-diligence': <DueDiligenceSection />,
  downloads: <DownloadsSection />,
  videos: <VideosSection />,
};

interface SectionPageProps {
  sectionId: SectionId;
}

export function SectionPage({ sectionId }: SectionPageProps) {
  const label = sections.find((section) => section.id === sectionId)?.label;

  return (
    <article className="section-page container" aria-labelledby="section-page-title">
      <header className="section-page-header">
        <h1 id="section-page-title">{label}</h1>
      </header>
      <div className="section-page-content">{content[sectionId]}</div>
    </article>
  );
}
