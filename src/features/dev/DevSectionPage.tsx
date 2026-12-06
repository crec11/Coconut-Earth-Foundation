import type { ReactNode } from 'react';
import { useNavigate } from 'react-router';
import type { HomeTabId } from '../home/homeTabs';
import { ApproachTab } from '../home/tabs/ApproachTab';
import { DueDiligenceTab } from '../home/tabs/DueDiligenceTab';
import { DownloadsTab } from '../home/tabs/DownloadsTab';
import { ImpactTab } from '../home/tabs/ImpactTab';
import { OverviewTab } from '../home/tabs/OverviewTab';
import { ProgressTab } from '../home/tabs/ProgressTab';
import { SupportTab } from '../home/tabs/SupportTab';
import { devPagePath, devPages } from './devPages';

interface DevSectionPageProps {
  pageId: HomeTabId;
}

export function DevSectionPage({ pageId }: DevSectionPageProps) {
  const navigate = useNavigate();
  const pageLabel = devPages.find((page) => page.id === pageId)?.label;

  function openPage(id: HomeTabId) {
    navigate(devPagePath(id));
  }

  const content: Record<HomeTabId, ReactNode> = {
    overview: <OverviewTab onSelectTab={openPage} />,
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
