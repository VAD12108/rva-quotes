export const brand = {
  name: "Richmond Quotes",
  email: "hello@rvaquotes.com",
  heroSubline:
    "Tell us what's going on. We may help you sort out what you need and connect you with a local pro.",
  shortDisclaimer:
    "Home-service requests may be shared with up to 3 partner contractors. This site does not perform the work.",
  contractorShareNote: "We share a request with up to 3 contractors.",
  insuranceAgentLabel:
    "Interested in shopping your home & auto insurance? Check to have an independent insurance agent contact you.",
};

export function homeConsentText(): string {
  return "I agree that Richmond Quotes and its partner contractors may contact me by phone, text, or email about this request. A request may be shared with up to 3 contractors.";
}

export function insuranceConsentText(): string {
  return "I agree that an independent insurance agent may contact me by phone, text, or email about home and auto coverage. This optional request is not a condition of purchase.";
}
