import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ProfileForm } from "@/components/profile-form";
import { getAuth } from "@/lib/auth";

export const metadata = { title: "Account settings" };

export default async function AccountSettingsPage() {
  const auth = await getAuth();
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");

  return (
    <main className="dashboard-content">
      <div className="eyebrow">
        <span className="eyebrow-dot" />
        Account
      </div>
      <h1>Account settings</h1>
      <p className="dashboard-lead">
        Your identity and verification state for this DevPilot workspace.
      </p>
      <section className="account-panel" aria-label="Account details">
        <div className="account-row">
          <span>Email</span>
          <span>{session.user.email}</span>
        </div>
        <div className="account-row">
          <span>Email status</span>
          <span>{session.user.emailVerified ? "Verified" : "Not verified"}</span>
        </div>
        <div className="account-row">
          <span>Member since</span>
          <span>
            {new Date(session.user.createdAt).toLocaleDateString("en", { dateStyle: "medium" })}
          </span>
        </div>
      </section>
      <section className="account-panel" aria-label="Edit profile">
        <h2 className="account-section-title">Profile</h2>
        <ProfileForm initialName={session.user.name} />
      </section>
    </main>
  );
}
