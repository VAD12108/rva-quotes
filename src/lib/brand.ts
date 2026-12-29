export const brand = {
  name: "Richmond Quotes",
  licenseLine: "Licensed P&C agent, License #1475894",
  heroSubline: "Licensed local agent. Home fixes and insurance quotes in one place.",
  carrierLine: "Multiple carriers. No carrier loyalty. We shop it for you.",
  coverageLimit:
    "Quotes and coverage are subject to underwriting and carrier approval. A carrier is not guaranteed to accept or renew a policy.",
  shortDisclaimer:
    "Licensed P&C agent with multiple carrier options. Home-service requests may be shared with partner contractors. Quotes and coverage are subject to underwriting and carrier approval. A carrier is not guaranteed to accept or renew a policy.",
};

export function insuranceConsentText(): string {
  return "I agree to be contacted by phone, text, or email by the licensed P&C agent and brokerage for this site about my insurance request.";
}

export function homeConsentText(): string {
  return "I agree to be contacted by phone, text, or email by Richmond Quotes and its partner contractors about my request.";
}
