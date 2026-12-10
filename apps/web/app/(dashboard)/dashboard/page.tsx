export const metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <main className="dashboard-content">
      <div className="eyebrow">
        <span className="eyebrow-dot" />
        Workspace overview
      </div>
      <h1>Your engineering workspace</h1>
      <p className="dashboard-lead">
        Your account is ready. Repository connections and analysis will appear here when those
        phases are implemented.
      </p>
      <div className="dashboard-grid">
        <section className="dashboard-panel">
          <h2>Repositories</h2>
          <p>No repository data is available yet.</p>
        </section>
        <section className="dashboard-panel">
          <h2>Recent analyses</h2>
          <p>Analysis history will appear when the repository engine is available.</p>
        </section>
        <section className="dashboard-panel">
          <h2>Account security</h2>
          <p>Manage your sign-in details and verified email status in account settings.</p>
        </section>
        <section className="dashboard-empty">
          <h2>No repositories connected</h2>
          <p>
            GitHub repository selection is part of Phase 2. This dashboard does not display sample
            repositories or fabricated analysis metrics.
          </p>
        </section>
      </div>
    </main>
  );
}
