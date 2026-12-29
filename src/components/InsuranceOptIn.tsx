"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { brand, insuranceConsentText } from "@/lib/brand";

export function InsuranceOptIn() {
  const [eligible, setEligible] = useState(false);
  const [optedIn, setOptedIn] = useState(false);
  const [checked, setChecked] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    void fetch("/api/leads/insurance-optin", { credentials: "same-origin", cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) return;
        const payload = (await response.json()) as { eligible?: boolean; optedIn?: boolean };
        if (cancelled) return;
        setEligible(Boolean(payload.eligible));
        setOptedIn(Boolean(payload.optedIn));
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!checked) {
      setError("Please agree to be contacted by an independent insurance agent.");
      return;
    }
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/leads/insurance-optin", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ consent: true }),
      });
      const payload = (await response.json()) as { error?: string; optedIn?: boolean };
      if (!response.ok) {
        setError(payload.error ?? "The insurance request could not be saved.");
        setPending(false);
        return;
      }
      setOptedIn(true);
    } catch {
      setError("The insurance request could not be saved. Please try again.");
    }
    setPending(false);
  }

  if (!eligible) return null;

  if (optedIn) {
    return (
      <p className="hint">
        You asked an independent insurance agent to contact you about home and auto coverage. That request is
        optional, and an agent may not reach out.
      </p>
    );
  }

  return (
    <form className="insurance-optin" onSubmit={onSubmit}>
      <label className="consent optional-agent">
        <input
          type="checkbox"
          name="insurance_agent_contact"
          value="yes"
          checked={checked}
          onChange={(event) => setChecked(event.target.checked)}
        />
        <span>{brand.insuranceAgentLabel}</span>
      </label>
      <p className="hint">
        {insuranceConsentText()} See the <Link href="/privacy">Privacy Policy</Link> and{" "}
        <Link href="/terms">Terms</Link>.
      </p>
      {error ? <p className="error">{error}</p> : null}
      <button className="button secondary" type="submit" disabled={pending || !checked}>
        {pending ? "Saving…" : "Ask an insurance agent to contact me"}
      </button>
    </form>
  );
}
