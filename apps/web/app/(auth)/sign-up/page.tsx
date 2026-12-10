import { AuthForm } from "@/components/auth-form";

export const metadata = { title: "Create account" };
export const dynamic = "force-dynamic";

export default function SignUpPage() {
  const githubEnabled = Boolean(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET);
  return <AuthForm mode="sign-up" githubEnabled={githubEnabled} />;
}
