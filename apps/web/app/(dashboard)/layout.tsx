import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { Brand } from "@/components/brand";
import { SignOutButton } from "@/components/sign-out-button";
import { getAuth } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: Readonly<{ children: ReactNode }>) {
  const auth = await getAuth();
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");

  return (
    <div className="dashboard-shell">
      <header className="dashboard-header">
        <Brand />
        <nav aria-label="Workspace navigation">
          <Link href="/dashboard">Overview</Link>
          <Link href="/dashboard/settings">Account</Link>
        </nav>
        <SignOutButton />
      </header>
      {children}
    </div>
  );
}
