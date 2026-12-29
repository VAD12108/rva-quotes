"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { LEAD_STATUSES, niches, type LeadStatus } from "@/lib/niches";

type Lead = {
  id: string;
  created_at: string;
  niche: string;
  status: LeadStatus;
  name: string;
  phone: string;
  email: string;
  zip: string;
  out_of_area: boolean;
  consent: boolean;
  fields: Record<string, string | string[]>;
  has_photo: boolean;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  referrer: string;
};

function formatValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value.join(", ");
  return value ?? "";
}

function insuranceInterest(fields: Record<string, string | string[]>): boolean {
  const value = fields.insurance_agent_contact;
  const text = Array.isArray(value) ? value[0] : value;
  return text === "yes";
}

export function AdminDashboard({ viewerLabel }: { viewerLabel: string }) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [niche, setNiche] = useState("");
  const [status, setStatus] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [insurance, setInsurance] = useState("");
  const [error, setError] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const query = useMemo(() => {
    const params = new URLSearchParams();
    if (niche) params.set("niche", niche);
    if (status) params.set("status", status);
    if (from) params.set("from", from);
    if (to) params.set("to", to);
    if (insurance) params.set("insurance", insurance);
    return params.toString();
  }, [niche, status, from, to, insurance]);

  const load = useCallback(async () => {
    setError("");
    const response = await fetch(`/api/admin/leads${query ? `?${query}` : ""}`, { cache: "no-store" });
    if (!response.ok) {
      setError("Could not load leads. Enter the owner password and try again.");
      return;
    }
    const payload = (await response.json()) as { leads: Lead[] };
    setLeads(payload.leads);
  }, [query]);

  useEffect(() => {
    void load();
  }, [load]);

  async function setLeadStatus(id: string, next: string) {
    const response = await fetch(`/api/admin/leads/${id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    if (!response.ok) {
      setError("Could not update that lead.");
      return;
    }
    await load();
  }

  async function removeLead(id: string) {
    if (!window.confirm("Delete this lead?")) return;
    const response = await fetch(`/api/admin/leads/${id}`, { method: "DELETE" });
    if (!response.ok) {
      setError("Could not delete that lead.");
      return;
    }
    await load();
  }

  return (
    <main className="section" id="content">
      <div className="wrap">
        <p className="eyebrow">Owner dashboard</p>
        <h1>Leads</h1>
        <p className="muted">
          Signed in as {viewerLabel}. {leads.length} shown.{" "}
          <button
            className="button secondary"
            type="button"
            onClick={() => {
              void fetch("/api/admin/logout", { method: "POST" }).then(() => window.location.reload());
            }}
          >
            Sign out
          </button>
        </p>

        <div className="filters card">
          <label className="field">
            <span className="label">Niche</span>
            <select value={niche} onChange={(event) => setNiche(event.target.value)}>
              <option value="">All niches</option>
              {niches.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span className="label">Status</span>
            <select value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="">All statuses</option>
              {LEAD_STATUSES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span className="label">From</span>
            <input type="date" value={from} onChange={(event) => setFrom(event.target.value)} />
          </label>
          <label className="field">
            <span className="label">To</span>
            <input type="date" value={to} onChange={(event) => setTo(event.target.value)} />
          </label>
          <label className="field">
            <span className="label">Insurance interest</span>
            <select value={insurance} onChange={(event) => setInsurance(event.target.value)}>
              <option value="">All leads</option>
              <option value="yes">Asked for an agent</option>
              <option value="no">Did not ask</option>
            </select>
          </label>
          <a className="button" href={`/api/admin/export${query ? `?${query}` : ""}`}>
            Export CSV
          </a>
        </div>

        {error ? <p className="error">{error}</p> : null}

        <div className="card" style={{ overflowX: "auto" }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>When</th>
                <th>Niche</th>
                <th>Name</th>
                <th>Contact</th>
                <th>ZIP</th>
                <th>Insurance interest</th>
                <th>Source</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td>{new Date(lead.created_at).toLocaleString()}</td>
                  <td>
                    {lead.niche}
                    {lead.fields.source === "quick-quote" ? <div className="pill">Quick quote</div> : null}
                  </td>
                  <td>{lead.name}</td>
                  <td>
                    {lead.phone}
                    <br />
                    {lead.email}
                  </td>
                  <td>
                    {lead.zip}
                    {lead.out_of_area ? <div className="pill">Out of area</div> : null}
                  </td>
                  <td>
                    {insuranceInterest(lead.fields) ? (
                      <span className="pill insurance-yes">Asked for an agent</span>
                    ) : (
                      <span className="muted">No</span>
                    )}
                  </td>
                  <td>
                    {lead.utm_source || lead.utm_medium || lead.utm_campaign
                      ? [lead.utm_source, lead.utm_medium, lead.utm_campaign].filter(Boolean).join(" / ")
                      : "Direct"}
                    {lead.referrer ? <div className="muted">{lead.referrer}</div> : null}
                  </td>
                  <td>
                    <select value={lead.status} onChange={(event) => void setLeadStatus(lead.id, event.target.value)}>
                      {LEAD_STATUSES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button className="button secondary" type="button" onClick={() => setOpenId(openId === lead.id ? null : lead.id)}>
                      {openId === lead.id ? "Hide" : "Details"}
                    </button>{" "}
                    <button className="button secondary" type="button" onClick={() => void removeLead(lead.id)}>
                      Delete
                    </button>
                    {openId === lead.id ? (
                      <div className="stack" style={{ marginTop: 10 }}>
                        <div>Consent: {lead.consent ? "yes" : "no"}</div>
                        <div>
                          Insurance interest: {insuranceInterest(lead.fields) ? "yes, asked for an agent" : "no"}
                        </div>
                        {lead.fields.insurance_consent === "yes" ? (
                          <div>Insurance consent: yes</div>
                        ) : null}
                        {Object.entries(lead.fields)
                          .filter(([key]) => key !== "insurance_agent_contact" && key !== "insurance_consent")
                          .map(([key, value]) => (
                            <div key={key}>
                              <strong>{key}:</strong> {formatValue(value)}
                            </div>
                          ))}
                        {lead.has_photo ? (
                          // Admin-only photo; the route checks the owner session.
                          // eslint-disable-next-line @next/next/no-img-element
                          <img className="photo" src={`/api/admin/photos/${lead.id}`} alt="Lead photo" />
                        ) : null}
                      </div>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {leads.length === 0 ? <p className="muted">No leads match these filters.</p> : null}
        </div>
      </div>
    </main>
  );
}
