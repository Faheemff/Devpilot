import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container content-page">
      <div className="eyebrow">
        <span className="eyebrow-dot" />
        404 · Page not found
      </div>
      <h1>That page is not in this workspace.</h1>
      <p className="content-intro">
        The address may be wrong, or the page may not have been released yet.
      </p>
      <p style={{ marginTop: 26 }}>
        <Link className="button button-primary" href="/">
          Return home
        </Link>
      </p>
    </main>
  );
}
