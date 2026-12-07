import { TabIntro } from '../components/TabIntro';
import { TabNavigation } from '../components/TabNavigation';
import { founderPhotoSize, founders } from '../founders';
import type { HomeTabId } from '../homeTabs';

interface MeetTheTeamTabProps {
  onSelectTab: (tab: HomeTabId) => void;
}

export function MeetTheTeamTab({ onSelectTab }: MeetTheTeamTabProps) {
  return (
    <>
      <TabIntro
        eyebrow="Meet the team"
        lead="Captain Britt Reynolds and Skipper Eric James Leitzke founded Coconut Earth Foundation to reduce pressure on forests by recovering discarded coconut shells, testing soil and tree-restoration approaches, and sharing evidence that communities and businesses can adapt."
        title="The founders behind Coconut Earth Foundation."
      >
        <p className="purpose-copy">
          <strong>Initial objective.</strong> The Foundation intends to test a responsible,
          measurable model in Thailand and publish lessons that could inform local adaptation
          elsewhere.
        </p>
      </TabIntro>
      <div className="founder-grid">
        {founders.map((founder) => (
          <article
            aria-labelledby={`${founder.id}-name`}
            className="founder-card"
            id={founder.id}
            key={founder.id}
          >
            <img
              alt={founder.photoAlt}
              height={founderPhotoSize.height}
              loading="lazy"
              src={founder.photo}
              width={founderPhotoSize.width}
            />
            <div className="founder-copy">
              <p className="eyebrow">{founder.role}</p>
              <h3 id={`${founder.id}-name`}>{founder.displayName}</h3>
              <p>{founder.bio}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="founder-note">
        The mission is currently self-funded. Subject to approved budgets, the majority of incoming
        support is intended to advance program work.
      </p>
      <TabNavigation
        nextAction="Review the approach"
        nextDescription="The next section explains the three stages of the proposed model, beginning with local shell recovery in Thailand."
        nextEyebrow="Next: Our approach"
        nextTab="approach"
        onSelectTab={onSelectTab}
      />
    </>
  );
}
