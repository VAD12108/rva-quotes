"use client";

import { useState } from "react";
import Link from "next/link";
import { niches } from "@/lib/niches";
import { isRichmondAreaZip } from "@/lib/zips";

const choices = [
  ...niches
    .filter((niche) => niche.category !== "prep")
    .map((niche) => ({ value: niche.slug, label: niche.name })),
  { value: "prep-check", label: "Not sure / insurance prep check" },
];

export function QuickQuote() {
  const [step, setStep] = useState<1 | 2>(1);
  const [need, setNeed] = useState("");
  const [zip, setZip] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const insurance = niches.find((niche) => niche.slug === need)?.category === "insurance";

  function continueStep(form: HTMLFormElement) {
    const data = new FormData(form);
    const next: Record<string, string> = {};
    if (!String(data.get("niche") ?? "")) next.niche = "Choose what you need.";
    if (!/^\d{5}$/.test(String(data.get("zip") ?? "").trim())) next.zip = "Enter a 5-digit ZIP code.";
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setFormError("");
      setStep(2);
    }
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (step === 1) {
      continueStep(form);
      return;
    }
    const data = new FormData(form);
    const next: Record<string, string> = {};
    if (String(data.get("name") ?? "").trim().length < 2) next.name = "Enter your name.";
    const phone = String(data.get("phone") ?? "").replace(/\D/g, "");
    if (phone.length !== 10 && !(phone.length === 11 && phone.startsWith("1"))) {
      next.phone = "Enter a 10-digit phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("email") ?? "").trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!data.get("consent")) next.consent = "Please agree to be contacted about this request.";
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setFormError("Please fix the highlighted fields.");
      return;
    }

    setPending(true);
    setFormError("");
    data.set("source", "quick-quote");
    data.set("consent", "yes");
    try {
      const response = await fetch("/api/leads", { method: "POST", body: data });
      const payload = (await response.json()) as { errors?: Record<string, string>; error?: string };
      if (!response.ok) {
        setErrors(payload.errors ?? {});
        setFormError(payload.error ?? "Please fix the highlighted fields.");
        setPending(false);
        return;
      }
      const niche = String(data.get("niche") ?? "");
      window.location.assign(`/thank-you?niche=${encodeURIComponent(niche)}&source=quick-quote`);
    } catch {
      setFormError("The request could not be sent. Please try again.");
      setPending(false);
    }
  }

  const zipWarning =
    /^\d{5}$/.test(zip) && !isRichmondAreaZip(zip)
      ? "This ZIP is outside Richmond City, Henrico, Chesterfield, and Hanover. You can still submit."
      : "";

  return (
    <form className="quick-quote" id="quick-quote" onSubmit={onSubmit} noValidate>
      <p className="eyebrow">Quick quote</p>
      <h2>Get a quote</h2>
      <div className="step-track" aria-hidden="true">
        <span className="on" />
        <span className={step === 2 ? "on" : ""} />
      </div>
      <p className="hint">
        Step {step} of 2. {step === 1 ? "Choose the need and ZIP." : "Add how a partner can reach you."} This
        site does not set a price.
      </p>
      <input type="hidden" name="source" value="quick-quote" />
      <div className="hp" aria-hidden="true">
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="field" hidden={step !== 1}>
        <span className="label">What do you need?</span>
        <select name="niche" value={need} onChange={(event) => setNeed(event.target.value)}>
          <option value="">Choose one</option>
          {choices.map((choice) => (
            <option key={choice.value} value={choice.value}>
              {choice.label}
            </option>
          ))}
        </select>
        {errors.niche ? <p className="error">{errors.niche}</p> : null}
      </label>

      <label className="field" hidden={step !== 1}>
        <span className="label">ZIP code</span>
        <input
          name="zip"
          inputMode="numeric"
          autoComplete="postal-code"
          value={zip}
          onChange={(event) => setZip(event.target.value)}
        />
        {zipWarning ? <p className="warning">{zipWarning}</p> : null}
        {errors.zip ? <p className="error">{errors.zip}</p> : null}
      </label>

      <label className="field" hidden={step !== 2}>
        <span className="label">Name</span>
        <input name="name" autoComplete="name" />
        {errors.name ? <p className="error">{errors.name}</p> : null}
      </label>
      <label className="field" hidden={step !== 2}>
        <span className="label">Phone</span>
        <input name="phone" type="tel" inputMode="numeric" autoComplete="tel" />
        {errors.phone ? <p className="error">{errors.phone}</p> : null}
      </label>
      <label className="field" hidden={step !== 2}>
        <span className="label">Email</span>
        <input name="email" type="email" autoComplete="email" />
        {errors.email ? <p className="error">{errors.email}</p> : null}
      </label>

      <div hidden={step !== 2}>
        <label className="consent">
          <input type="checkbox" name="consent" value="yes" />
          <span>
            {insurance || need === "prep-check"
              ? "I agree to be contacted by phone, text, or email by RVA Cover Prep and its partner companies, including partner insurance agents and companies, about my request."
              : "I agree to be contacted by phone, text, or email by RVA Cover Prep and its partner companies about my request."}{" "}
            Message and data rates may apply. Consent is not a condition of purchase. See the{" "}
            <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms</Link>.
          </span>
        </label>
        {errors.consent ? <p className="error">{errors.consent}</p> : null}
      </div>

      {formError ? <p className="error">{formError}</p> : null}
      <div className="form-actions">
        {step === 2 ? (
          <button className="button secondary" type="button" onClick={() => setStep(1)}>
            Back
          </button>
        ) : null}
        <button className="button quote-button" type="submit" disabled={pending}>
          {step === 1 ? "Continue" : pending ? "Sending…" : "Get My Quote"}
        </button>
      </div>
    </form>
  );
}
