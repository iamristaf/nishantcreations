import { AdminShell } from "@/components/admin/AdminShell";
import { requireStudioSession } from "@/lib/auth/session";
import { initials, toneFor } from "@/lib/initials";
import { userSummary } from "@/lib/admin/users";

export const metadata = { title: "Users", robots: { index: false, follow: false } };

const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" });

export default async function AdminUsers() {
  const session = await requireStudioSession();
  const { total, recent } = await userSummary();
  return (
    <AdminShell active="users" email={session.user.email} title="Users" description={`${total} registered website account${total === 1 ? "" : "s"}. Showing the newest 100.`}>
      <div className="admin-card overflow-x-auto">
        <table className="admin-table">
          <thead><tr><th>Name</th><th>Email</th><th>Status</th><th>Joined</th></tr></thead>
          <tbody>
            {recent.map((u) => (
              <tr key={u.id}>
                <td><span className="flex items-center gap-3"><span className={`avatar ${toneFor(u.email)}`} aria-hidden="true">{initials(u.name || u.email)}</span>{u.name}</span></td><td className="break-all">{u.email}</td>
                <td><span className="request-status" data-status={u.verified ? "resolved" : "declined"}>{u.verified ? "Verified" : "Unverified"}</span></td>
                <td>{u.createdAt ? dateFormat.format(u.createdAt) : "—"}</td>
              </tr>
            ))}
            {recent.length === 0 && <tr><td colSpan={4}>No users have registered yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
