// Keeps the admin chrome covering the site while an admin page loads.
export default function AdminLoading() {
  return (
    <div className="admin-shell">
      <div className="page-loader w-full" role="status" aria-live="polite">
        <span className="page-loader-spinner" aria-hidden="true" />
        <span>Loading…</span>
      </div>
    </div>
  );
}
