import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AccountHeader } from "@/components/auth/AccountHeader";
import { ConnectGoogleButton, SignOutButton } from "@/components/auth/AccountControls";
import { ProfileForm } from "@/components/auth/ProfileForm";
import { SetPasswordForm } from "@/components/auth/SetPasswordForm";
import { googleConfigured } from "@/lib/auth/config";
import { getAuth } from "@/lib/auth/server";
import { getUserSession } from "@/lib/auth/session";

export const metadata = { title: "Your profile", robots: { index: false, follow: false } };

const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" });

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ google?: string }> }) {
  const session = await getUserSession();
  if (!session) redirect("/login?next=%2Faccount");
  const { google } = await searchParams;
  const providers = await getAuth().api.listUserAccounts({ headers: await headers() });
  const googleConnected = providers.some((p) => p.providerId === "google");
  const hasPassword = providers.some((p) => p.providerId === "credential");
  const { user } = session;

  return (
    <div className="studio-container studio-content">
      <AccountHeader user={user} active="profile" />
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <section className="admin-card grid gap-5" aria-labelledby="profile-details">
          <h2 id="profile-details" className="!mb-0">Personal details</h2>
          <ProfileForm name={user.name} />
          <dl>
            <div className="profile-field"><dt>Email</dt><dd>{user.email}</dd></div>
            <div className="profile-field">
              <dt>Email status</dt>
              <dd><span className="request-status" data-status={user.emailVerified ? "resolved" : "declined"}>{user.emailVerified ? "Verified" : "Not verified"}</span></dd>
            </div>
            <div className="profile-field"><dt>Member since</dt><dd>{dateFormat.format(user.createdAt)}</dd></div>
          </dl>
        </section>

        <section className="admin-card grid gap-5" aria-labelledby="profile-security">
          <h2 id="profile-security" className="!mb-0">Sign-in methods</h2>
          <dl>
            <div className="profile-field">
              <dt>Email &amp; password</dt>
              <dd><span className="request-status" data-status={hasPassword ? "resolved" : "in-review"}>{hasPassword ? "Enabled" : "Not set"}</span></dd>
            </div>
            {googleConfigured() && (
              <div className="profile-field">
                <dt>Google</dt>
                <dd><span className="request-status" data-status={googleConnected ? "resolved" : "in-review"}>{googleConnected ? "Connected" : "Not connected"}</span></dd>
              </div>
            )}
          </dl>
          {googleConfigured() && !googleConnected && <ConnectGoogleButton />}
          {google === "error" && <p role="alert" className="error-text">Google couldn’t be connected. Use the same verified email address.</p>}
          {user.emailVerified && !hasPassword && <SetPasswordForm />}
          <div className="border-t pt-5" style={{ borderColor: "var(--line)" }}><SignOutButton /></div>
        </section>
      </div>
    </div>
  );
}
