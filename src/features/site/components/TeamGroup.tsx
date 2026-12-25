import type { TeamMember } from '../founders';

interface TeamGroupProps {
  /** Heading for the group, such as "Board members". */
  title: string;
  /** Id of the heading, so the section is named by it. */
  titleId: string;
  members: readonly TeamMember[];
}

/** A titled group of team members below the founders, each with a photo beside their bio. */
export function TeamGroup({ members, title, titleId }: TeamGroupProps) {
  return (
    <section aria-labelledby={titleId} className="team-group">
      <h3 id={titleId}>{title}</h3>
      {members.map((member) => (
        <article
          aria-labelledby={`${member.id}-name`}
          className="member-card"
          id={member.id}
          key={member.id}
        >
          <figure className="member-photo">
            <img
              alt={member.photoAlt}
              height={member.photoHeight}
              loading="lazy"
              src={member.photo}
              width={member.photoWidth}
            />
            {member.photoCredit ? (
              <figcaption className="caption">{member.photoCredit}</figcaption>
            ) : null}
          </figure>
          <div className="member-copy flow">
            <p className="eyebrow">{member.role}</p>
            <h4 id={`${member.id}-name`}>{member.name}</h4>
            {member.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}
