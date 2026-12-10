"use client";

import Link from "next/link";
import { type FormEvent, useState } from "react";
import { authClient } from "@/lib/auth-client";

type AuthMode = "sign-in" | "sign-up" | "forgot-password" | "reset-password";

export function AuthForm({
  mode,
  githubEnabled = false,
}: {
  mode: AuthMode;
  githubEnabled?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const isSignUp = mode === "sign-up";
  const isSignIn = mode === "sign-in";
  const isForgot = mode === "forgot-password";
  const isReset = mode === "reset-password";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setError("");

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    try {
      if (isSignUp) {
        const name = String(form.get("name") ?? "").trim();
        const result = await authClient.signUp.email({
          name,
          email,
          password,
          callbackURL: "/dashboard",
        });
        if (result.error) throw new Error(result.error.message);
        setMessage(
          "If email delivery is configured, check your inbox for a verification link before signing in.",
        );
      } else if (isSignIn) {
        const result = await authClient.signIn.email({ email, password });
        if (result.error) throw new Error(result.error.message);
        window.location.assign("/dashboard");
        return;
      } else if (isForgot) {
        const result = await authClient.requestPasswordReset({
          email,
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (result.error) throw new Error(result.error.message);
        setMessage(
          "If the account exists and email delivery is configured, a reset link will arrive shortly.",
        );
      } else if (isReset) {
        const newPassword = String(form.get("password") ?? "");
        const confirmation = String(form.get("confirmPassword") ?? "");
        const token = new URLSearchParams(window.location.search).get("token");
        if (!token) throw new Error("This reset link is missing its token. Request a new one.");
        if (newPassword !== confirmation) throw new Error("The passwords do not match.");
        const result = await authClient.resetPassword({ newPassword, token });
        if (result.error) throw new Error(result.error.message);
        setMessage("Your password has been reset. You can now sign in.");
      }
    } catch {
      setError(
        isSignIn
          ? "Sign-in failed. Check your details and verify your email address."
          : isSignUp
            ? "Account creation failed. Check the fields and email delivery configuration."
            : "We could not complete that request. Check the link and email configuration, then try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function signInWithGitHub() {
    setBusy(true);
    setError("");
    try {
      const result = await authClient.signIn.social({
        provider: "github",
        callbackURL: "/dashboard",
      });
      if (result.error) throw new Error("OAuth sign-in failed");
    } catch {
      setBusy(false);
      setError("GitHub sign-in failed. Check the OAuth app configuration and try again.");
    }
  }

  const title = isSignUp
    ? "Create your account"
    : isSignIn
      ? "Welcome back"
      : isForgot
        ? "Reset your password"
        : "Choose a new password";

  return (
    <div className="auth-card">
      <Link className="auth-back" href="/">
        ← <span>Back to DevPilot AI</span>
      </Link>
      <h1>{title}</h1>
      <p className="auth-subtitle">
        {isSignUp
          ? "Create an account to access the DevPilot foundation dashboard."
          : isSignIn
            ? "Sign in to continue to your workspace."
            : isForgot
              ? "We will send a password reset link if the account exists."
              : "Use a strong password you do not use elsewhere."}
      </p>

      <form className="auth-form" onSubmit={handleSubmit}>
        {isSignUp && (
          <div className="form-field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              autoComplete="name"
              minLength={2}
              maxLength={80}
              required
            />
          </div>
        )}
        {!isReset && (
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
            />
          </div>
        )}
        {!isForgot && (
          <div className="form-field">
            <label htmlFor="password">{isReset ? "New password" : "Password"}</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete={isSignIn ? "current-password" : "new-password"}
              minLength={8}
              maxLength={128}
              required
            />
          </div>
        )}
        {isReset && (
          <div className="form-field">
            <label htmlFor="confirmPassword">Confirm new password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              minLength={8}
              maxLength={128}
              required
            />
          </div>
        )}
        <button className="button button-primary auth-submit" type="submit" disabled={busy}>
          {busy
            ? "Please wait…"
            : isSignUp
              ? "Create account"
              : isSignIn
                ? "Sign in"
                : isForgot
                  ? "Send reset link"
                  : "Reset password"}
        </button>
      </form>

      {message && (
        <p className="auth-message" role="status">
          {message}
        </p>
      )}
      {error && (
        <p className="auth-message auth-error" role="alert">
          {error}
        </p>
      )}

      {githubEnabled && (isSignIn || isSignUp) && (
        <>
          <div className="auth-divider">or continue with</div>
          <button
            className="button button-secondary auth-submit"
            type="button"
            onClick={signInWithGitHub}
            disabled={busy}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.11.08 1.7 1.14 1.7 1.14.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.51 0-1.22.44-2.21 1.14-2.99-.12-.28-.5-1.41.11-2.95 0 0 .93-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.67.11 2.95.71.78 1.14 1.77 1.14 2.99 0 4.28-2.6 5.23-5.08 5.5.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
            </svg>
            Continue with GitHub
          </button>
        </>
      )}

      <div className="auth-links">
        {isSignIn && <Link href="/forgot-password">Forgot password?</Link>}
        {isSignIn && <Link href="/sign-up">Create an account</Link>}
        {isSignUp && <Link href="/sign-in">Already have an account? Sign in</Link>}
        {(isForgot || isReset) && <Link href="/sign-in">Back to sign in</Link>}
      </div>
      <p className="auth-legal">
        Email verification and password reset require SMTP settings in the local environment.
      </p>
    </div>
  );
}
