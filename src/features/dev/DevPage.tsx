import { useState } from 'react';
import { HomeFooter } from '../home/components/HomeFooter';
import { HomeHeader } from '../home/components/HomeHeader';
import { HomeInformation } from '../home/HomeInformation';
import { homeTabs } from '../home/homeTabs';
import type { HomeTabId } from '../home/homeTabs';
import { DevHero } from './components/DevHero';
import { EvidencePromise } from './components/EvidencePromise';
import { MissionStats } from './components/MissionStats';
import { ModelComparison } from './components/ModelComparison';
import '../home/HomePage.css';
import './DevPage.css';

export function DevPage() {
  const [activeTab, setActiveTab] = useState<HomeTabId>(homeTabs[0].id);

  function openTab(tab: HomeTabId) {
    setActiveTab(tab);
    document
      .getElementById('information-title')
      ?.parentElement?.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="site-shell">
      <HomeHeader />
      <main id="home">
        <DevHero onSeePlan={() => openTab('approach')} onSupport={() => openTab('support')} />
        <MissionStats />
        <ModelComparison />
        <EvidencePromise />
        <HomeInformation activeTab={activeTab} onSelectTab={setActiveTab} />
      </main>
      <HomeFooter onDueDiligenceClick={() => openTab('due-diligence')} />
    </div>
  );
}
