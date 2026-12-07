import { SiteHero } from './components/SiteHero';
import { EvidencePromise } from './components/EvidencePromise';
import { MissionIndex } from './components/MissionIndex';
import { MissionStats } from './components/MissionStats';
import { ModelComparison } from './components/ModelComparison';

export function SiteHomePage() {
  return (
    <>
      <SiteHero />
      <MissionStats />
      <ModelComparison />
      <EvidencePromise />
      <MissionIndex />
    </>
  );
}
