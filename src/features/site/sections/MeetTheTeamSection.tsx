import { NextPageCard } from '../components/NextPageCard';
import { SectionIntro } from '../components/SectionIntro';
import { TeamGroup } from '../components/TeamGroup';
import { boardMembers, contributors, founders } from '../founders';

export function MeetTheTeamSection() {
  return (
    <>
      <SectionIntro
        eyebrow="Meet the team"
        lead="Captain Britt Reynolds and Skipper Eric James Leitzke founded Coconut Earth Foundation to reduce pressure on forests by recovering discarded coconut shells, testing soil and tree-restoration approaches, and sharing evidence that communities and businesses can adapt."
        title="The founders behind Coconut Earth Foundation."
      >
        <p className="callout-note">
          <strong>Initial objective.</strong> The Foundation intends to test a responsible,
          measurable model in Thailand and publish lessons that could inform local adaptation
          elsewhere.
        </p>
      </SectionIntro>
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
              height={founder.photoHeight}
              loading="lazy"
              src={founder.photo}
              width={founder.photoWidth}
            />
            <div className="founder-copy">
              <p className="eyebrow">{founder.role}</p>
              <h3 id={`${founder.id}-name`}>{founder.displayName}</h3>
              {founder.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
      <TeamGroup members={boardMembers} title="Board members" titleId="board-members-title" />
      <TeamGroup members={contributors} title="Contributors" titleId="contributors-title" />
      <p className="founder-note">
        The mission is currently self-funded. Subject to approved budgets, the majority of incoming
        support is intended to advance program work.
      </p>
      <NextPageCard
        description="The funding section explains how prospective contributions could support evidence and measured progress."
        pageId="support"
      />
    </>
  );
}
