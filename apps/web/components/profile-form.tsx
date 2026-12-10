"use client";

import { type FormEvent, useState } from "react";
import { authClient } from "@/lib/auth-client";

export function ProfileForm({ initialName }: { initialName: string }) {
  const [name, setName] = useState(initialName);
  const [savedName, setSavedName] = useState(initialName);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setError("");

    try {
      const result = await authClient.updateUser({ name: name.trim() });
      if (result.error) throw new Error(result.error.message);
      setSavedName(name.trim());
      setMessage("Your profile name has been updated.");
    } catch {
      setError("We could not update your profile. Check the name and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="profile-form" onSubmit={saveProfile}>
      <label className="form-field" htmlFor="profile-name">
        <span>Display name</span>
        <input
          id="profile-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          minLength={2}
          maxLength={80}
          autoComplete="name"
          required
        />
      </label>
      <button
        className="button button-primary"
        type="submit"
        disabled={busy || name.trim() === savedName}
      >
        {busy ? "Saving…" : "Save profile"}
      </button>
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
    </form>
  );
}
