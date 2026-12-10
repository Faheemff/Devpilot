export default function DashboardLoading() {
  return (
    <main className="dashboard-content" aria-busy="true" aria-label="Loading dashboard">
      <div className="loading-line loading-short" />
      <div className="loading-line loading-title" />
      <div className="loading-line loading-copy" />
      <div className="dashboard-grid">
        <div className="loading-panel" />
        <div className="loading-panel" />
        <div className="loading-panel" />
      </div>
      <span className="sr-only">Loading your workspace…</span>
    </main>
  );
}
