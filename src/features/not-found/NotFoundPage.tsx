import { ButtonLink } from '../../components/ui/ButtonLink';

export function NotFoundPage() {
  return (
    <section className="container section flow" aria-labelledby="not-found-title">
      <p className="eyebrow">Page not found</p>
      <h1 id="not-found-title">We couldn&apos;t find that page.</h1>
      <p className="lead">
        The address may have changed. The home page has the Foundation&apos;s mission, team, and
        documents.
      </p>
      <div className="button-group">
        <ButtonLink to="/">Go to the home page</ButtonLink>
      </div>
    </section>
  );
}
