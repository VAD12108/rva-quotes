"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Niche } from "@/lib/niches";
import { isRichmondAreaZip } from "@/lib/zips";

export function LeadForm({ niche }: { niche: Niche }) {
  const router = useRouter();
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

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setPending(true);
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("niche", niche.slug);
    if (data.get("consent")) data.set("consent", "yes");

    try {
      const response = await fetch("/api/leads", { method: "POST", body: data });
      const payload = (await response.json()) as { ok?: boolean; errors?: Record<string, string>; error?: string };
      if (!response.ok) {
        setErrors(payload.errors ?? {});
        setFormError(payload.error ?? "Please fix the highlighted fields.");
        setPending(false);
        return;
      }
      router.push(`/thank-you?niche=${encodeURIComponent(niche.slug)}`);
    } catch {
      setFormError("The request could not be sent. Please try again.");
      setPending(false);
    }
  }

  return (
    <form className="form card" onSubmit={onSubmit} noValidate>
      <input type="hidden" name="niche" value={niche.slug} />
      <div className="hp" aria-hidden="true">
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {fields.map((field) => {
        const error = errors[field.name];
        if (field.type === "checkboxes") {
          return (
            <fieldset className="field" key={field.name}>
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
            <fieldset className="field" key={field.name}>
              <legend>{field.label}</legend>
              <div className="choices">
                {field.options?.map((option) => (
                  <label className="choice" key={option.value}>
                    <input type="radio" name={field.name} value={option.value} required={field.required} />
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
            <label className="field" key={field.name}>
              <span className="label">
                {field.label}
                {field.required ? "" : " (optional)"}
              </span>
              <select name={field.name} defaultValue="" required={field.required}>
                <option value="" disabled={field.required}>
                  {field.required ? "Choose one" : "No preference"}
                </option>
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
            <label className="field" key={field.name}>
              <span className="label">{field.label} (optional)</span>
              <input name={field.name} type="file" accept="image/jpeg,image/png,image/webp" />
              {field.hint ? <p className="hint">{field.hint}</p> : null}
              {error ? <p className="error">{error}</p> : null}
            </label>
          );
        }

        return (
          <label className="field" key={field.name}>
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
              required={field.required}
              onBlur={field.type === "zip" ? (event) => checkZip(event.currentTarget.value) : undefined}
              onChange={field.type === "zip" ? (event) => checkZip(event.currentTarget.value) : undefined}
            />
            {field.hint ? <p className="hint">{field.hint}</p> : null}
            {field.type === "zip" && zipWarning ? <p className="warning">{zipWarning}</p> : null}
            {error ? <p className="error">{error}</p> : null}
          </label>
        );
      })}

      <label className="consent">
        <input type="checkbox" name="consent" value="yes" required />
        <span>
          I agree to be contacted by phone, text, or email by RVA Quote Desk and its partner companies about my
          request. Message and data rates may apply. Consent is not a condition of purchase. See the{" "}
          <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms</Link>.
        </span>
      </label>
      {errors.consent ? <p className="error">{errors.consent}</p> : null}
      {formError ? <p className="error">{formError}</p> : null}

      <button className="button" type="submit" disabled={pending}>
        {pending ? "Sending…" : niche.cta}
      </button>
      <p className="hint">
        RVA Quote Desk shares this request with partner companies. We do not perform the work ourselves.
      </p>
    </form>
  );
}
