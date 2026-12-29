"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { appendLeadSource } from "@/lib/attribution";
import { brand, homeConsentText, insuranceConsentText } from "@/lib/brand";
import type { Niche, NicheField } from "@/lib/niches";
import { isRichmondAreaZip } from "@/lib/zips";

const CONTACT_FIELDS = new Set([
  "zip",
  "name",
  "phone",
  "email",
  "street_address",
  "property_address",
  "best_time",
  "photo",
]);

function stepFor(field: NicheField, niche: Niche): 1 | 2 {
  if (niche.category === "prep" && field.name === "zip") return 1;
  return CONTACT_FIELDS.has(field.name) ? 2 : 1;
}

export function LeadForm({ niche }: { niche: Niche }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [zipWarning, setZipWarning] = useState("");
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);

  const fields = useMemo(() => niche.fields, [niche]);

  function checkZip(value: string) {
    const zip = value.trim();
    if (/^\d{5}$/.test(zip) && !isRichmondAreaZip(zip)) {
      setZipWarning(
        "This ZIP is outside Richmond City, Henrico, Chesterfield, and Hanover. You can still submit; the request will be flagged for review.",
      );
    } else {
      setZipWarning("");
    }
  }

  function validateStep(form: HTMLFormElement, current: 1 | 2): boolean {
    const nextErrors: Record<string, string> = {};
    const data = new FormData(form);
    for (const field of fields) {
      if (stepFor(field, niche) !== current) continue;
      if (field.type === "checkboxes") {
        if (field.required && data.getAll(field.name).length === 0) {
          nextErrors[field.name] = "Choose at least one option.";
        }
        continue;
      }
      if (field.type === "file") continue;
      const value = String(data.get(field.name) ?? "").trim();
      if (field.required && !value) nextErrors[field.name] = "This field is required.";
    }
    if (current === 2) {
      const phone = String(data.get("phone") ?? "").replace(/\D/g, "");
      if (phone.length !== 10 && !(phone.length === 11 && phone.startsWith("1"))) {
        nextErrors.phone = "Enter a 10-digit phone number.";
      }
      const email = String(data.get("email") ?? "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Enter a valid email address.";
      const zip = String(data.get("zip") ?? "").trim();
      if (!/^\d{5}$/.test(zip)) nextErrors.zip = "Enter a 5-digit ZIP code.";
      if (!data.get("consent")) nextErrors.consent = "Please agree to be contacted about this request.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (step === 1) {
      if (validateStep(form, 1)) {
        setFormError("");
        setStep(2);
        requestAnimationFrame(() => {
          document.getElementById("request-form")?.scrollIntoView({ block: "start" });
        });
      } else {
        setFormError("Please finish this step before continuing.");
      }
      return;
    }
    const stepOneOk = validateStep(form, 1);
    if (!stepOneOk) {
      setStep(1);
      setFormError("Please finish the job details before sending.");
      return;
    }
    if (!validateStep(form, 2)) {
      setFormError("Please fix the highlighted fields.");
      return;
    }
    setFormError("");
    setPending(true);
    const data = new FormData(form);
    data.set("niche", niche.slug);
    if (data.get("consent")) data.set("consent", "yes");
    appendLeadSource(data);

    try {
      const response = await fetch("/api/leads", { method: "POST", body: data });
      const payload = (await response.json()) as { ok?: boolean; errors?: Record<string, string>; error?: string };
      if (!response.ok) {
        setErrors(payload.errors ?? {});
        setFormError(payload.error ?? "Please fix the highlighted fields.");
        setPending(false);
        return;
      }
      window.location.assign(`/thank-you?niche=${encodeURIComponent(niche.slug)}`);
    } catch {
      setFormError("The request could not be sent. Please try again.");
      setPending(false);
    }
  }

  return (
    <form className="form card" id="request-form" onSubmit={onSubmit} noValidate>
      <input type="hidden" name="niche" value={niche.slug} />
      <div className="hp" aria-hidden="true">
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="steps" aria-label="Form progress">
        <p className="eyebrow">Step {step} of 2</p>
        <div className="step-track" aria-hidden="true">
          <span className={step >= 1 ? "on" : ""} />
          <span className={step >= 2 ? "on" : ""} />
        </div>
        <p className="hint">
          {step === 1
            ? niche.category === "insurance"
              ? "Tell us about the coverage."
              : "Tell us about the job."
            : "How should we reach you?"}
        </p>
      </div>

      {fields.map((field) => {
        const error = errors[field.name];
        const hidden = stepFor(field, niche) !== step;
        if (field.type === "checkboxes") {
          return (
            <fieldset className="field" key={field.name} hidden={hidden}>
              <legend>{field.label}</legend>
              <div className="choices">
                {field.options?.map((option) => (
                  <label className="choice" key={option.value}>
                    <input type="checkbox" name={field.name} value={option.value} />
                    {option.label}
                  </label>
                ))}
              </div>
              {error ? <p className="error">{error}</p> : null}
            </fieldset>
          );
        }

        if (field.type === "radio") {
          return (
            <fieldset className="field" key={field.name} hidden={hidden}>
              <legend>{field.label}</legend>
              <div className="choices">
                {field.options?.map((option) => (
                  <label className="choice" key={option.value}>
                    <input type="radio" name={field.name} value={option.value} />
                    {option.label}
                  </label>
                ))}
              </div>
              {error ? <p className="error">{error}</p> : null}
            </fieldset>
          );
        }

        if (field.type === "select") {
          return (
            <label className="field" key={field.name} hidden={hidden}>
              <span className="label">
                {field.label}
                {field.required ? "" : " (optional)"}
              </span>
              <select name={field.name} defaultValue="">
                <option value="">{field.required ? "Choose one" : "No preference"}</option>
                {field.options?.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              {field.hint ? <p className="hint">{field.hint}</p> : null}
              {error ? <p className="error">{error}</p> : null}
            </label>
          );
        }

        if (field.type === "file") {
          return (
            <label className="field" key={field.name} hidden={hidden}>
              <span className="label">{field.label} (optional)</span>
              <input name={field.name} type="file" accept="image/jpeg,image/png,image/webp" />
              {field.hint ? <p className="hint">{field.hint}</p> : null}
              {error ? <p className="error">{error}</p> : null}
            </label>
          );
        }

        return (
          <label className="field" key={field.name} hidden={hidden}>
            <span className="label">
              {field.label}
              {field.required ? "" : " (optional)"}
            </span>
            <input
              name={field.name}
              type={field.type === "zip" ? "text" : field.type}
              inputMode={field.type === "zip" || field.type === "tel" ? "numeric" : undefined}
              autoComplete={
                field.name === "name"
                  ? "name"
                  : field.name === "email"
                    ? "email"
                    : field.name === "phone"
                      ? "tel"
                      : field.name === "zip"
                        ? "postal-code"
                        : field.name === "street_address"
                          ? "street-address"
                          : "on"
              }
              maxLength={field.maxLength}
              onBlur={field.type === "zip" ? (event) => checkZip(event.currentTarget.value) : undefined}
              onChange={field.type === "zip" ? (event) => checkZip(event.currentTarget.value) : undefined}
            />
            {field.hint ? <p className="hint">{field.hint}</p> : null}
            {field.type === "zip" && zipWarning ? <p className="warning">{zipWarning}</p> : null}
            {error ? <p className="error">{error}</p> : null}
          </label>
        );
      })}

      <div hidden={step !== 2}>
        <label className="consent">
          <input type="checkbox" name="consent" value="yes" />
          <span>
            {niche.category === "insurance" || niche.category === "prep"
              ? insuranceConsentText()
              : homeConsentText()}{" "}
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
        <button className="button" type="submit" disabled={pending}>
          {step === 1 ? "Continue" : pending ? "Sending…" : niche.cta}
        </button>
      </div>
      <p className="hint">
        {niche.category === "insurance" || niche.category === "prep"
          ? `${brand.licenseLine}. Quotes and coverage are subject to underwriting and carrier approval. A carrier is not guaranteed to accept or renew a policy.`
          : "Richmond Quotes shares this request with partner contractors. We do not perform the work ourselves."}
      </p>
    </form>
  );
}
