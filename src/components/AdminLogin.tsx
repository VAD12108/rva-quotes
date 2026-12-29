"use client";

import { useState } from "react";

export function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(payload.error ?? "Could not open the dashboard.");
        setPending(false);
        return;
      }
      window.location.reload();
    } catch {
      setError("Could not open the dashboard.");
      setPending(false);
    }
  }

  return (
    <form className="card" onSubmit={onSubmit}>
      <label className="field">
        <span className="label">Owner password</span>
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>
      {error ? <p className="error">{error}</p> : null}
      <button className="button" type="submit" disabled={pending || password.length === 0}>
        {pending ? "Checking…" : "Open leads"}
      </button>
    </form>
  );
}
