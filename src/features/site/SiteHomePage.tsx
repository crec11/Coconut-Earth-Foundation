import { EvidencePromise } from './components/EvidencePromise';
import { MissionIndex } from './components/MissionIndex';
import { MissionStats } from './components/MissionStats';
import { MissionStrip } from './components/MissionStrip';
import { ModelComparison } from './components/ModelComparison';
import { RootsConnection } from './components/RootsConnection';
import { SiteHero } from './components/SiteHero';
import { SupportCallout } from './components/SupportCallout';

export function SiteHomePage() {
  return (
    <>
      <div className="first-screen">
        <SiteHero />
        <MissionStrip />
      </div>
      <MissionStats />
      <RootsConnection />
      <ModelComparison />
      <EvidencePromise />
      <MissionIndex />
      <SupportCallout />
    </>
  );
}
