"use client";

export default function DashboardError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="dashboard-content">
      <div className="eyebrow">
        <span className="eyebrow-dot" />
        Workspace unavailable
      </div>
      <h1>We could not load this page.</h1>
      <p className="dashboard-lead">
        Check your connection and try again. Sensitive error details are not shown here.
      </p>
      <button
        className="button button-secondary"
        type="button"
        onClick={() => reset()}
        style={{ marginTop: 20 }}
      >
        Try again
      </button>
    </main>
  );
}
