import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section className="panel-intro not-found" aria-labelledby="not-found-title">
      <p className="eyebrow">Page not found</p>
      <h1 id="not-found-title">We couldn&apos;t find that page.</h1>
      <p className="panel-lead">
        The address may have changed. The home page has the Foundation&apos;s mission, team, and
        documents.
      </p>
      <Link className="primary-button" to="/">
        Go to the home page
      </Link>
    </section>
  );
}
