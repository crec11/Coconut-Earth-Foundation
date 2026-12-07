import type { ReactNode } from 'react';
import { useNavigate } from 'react-router';
import type { HomeTabId } from '../home/homeTabs';
import { ApproachTab } from '../home/tabs/ApproachTab';
import { DueDiligenceTab } from '../home/tabs/DueDiligenceTab';
import { DownloadsTab } from '../home/tabs/DownloadsTab';
import { ImpactTab } from '../home/tabs/ImpactTab';
import { MeetTheTeamTab } from '../home/tabs/MeetTheTeamTab';
import { ProgressTab } from '../home/tabs/ProgressTab';
import { SupportTab } from '../home/tabs/SupportTab';
import { devPagePath, devPages } from './devPages';
import type { DevPageId } from './devPages';
import { EvidenceSection } from './sections/EvidenceSection';
import { VideosSection } from './sections/VideosSection';
import { WhyItMattersSection } from './sections/WhyItMattersSection';

interface DevSectionPageProps {
  pageId: DevPageId;
}

export function DevSectionPage({ pageId }: DevSectionPageProps) {
  const navigate = useNavigate();
  const pageLabel = devPages.find((page) => page.id === pageId)?.label;

  function openPage(id: HomeTabId) {
    navigate(devPagePath(id));
  }

  const content: Record<DevPageId, ReactNode> = {
    'why-it-matters': <WhyItMattersSection />,
    evidence: <EvidenceSection />,
    videos: <VideosSection />,
    'meet-the-team': <MeetTheTeamTab onSelectTab={openPage} />,
    approach: <ApproachTab onSelectTab={openPage} />,
    progress: <ProgressTab onSelectTab={openPage} />,
    impact: <ImpactTab onSelectTab={openPage} />,
    support: <SupportTab onSelectTab={openPage} />,
    'due-diligence': <DueDiligenceTab onSelectTab={openPage} />,
    downloads: <DownloadsTab />,
  };

  return (
    <article className="section-page" aria-labelledby="section-page-title">
      <header className="section-page-header">
        <h1 id="section-page-title">{pageLabel}</h1>
      </header>
      <div className="section-page-panel">{content[pageId]}</div>
    </article>
  );
}
