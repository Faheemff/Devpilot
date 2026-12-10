"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function signOut() {
    setBusy(true);
    setError("");
    try {
      const result = await authClient.signOut();
      if (result.error) throw new Error("Sign-out failed");
      window.location.assign("/");
    } catch {
      setBusy(false);
      setError("Could not sign out. Try again.");
    }
  }

  return (
    <div className="signout-wrap">
      <button className="button button-secondary" type="button" onClick={signOut} disabled={busy}>
        {busy ? "Signing out…" : "Sign out"}
      </button>
      {error && (
        <span className="signout-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
