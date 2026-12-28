export type IdentityFailure = { verified: false; reason: string };

export type PersonIdentity = {
  verified: true;
  kind: "person";
  sub: string;
  email: string;
  emailVerified: boolean;
  name: string;
  simulated: boolean;
  stage?: "production" | "preview";
};

export type KeyIdentity = {
  verified: true;
  kind: "key";
  sub: string;
  email: string;
  name: string;
  simulated: boolean;
  stage?: "production" | "preview";
};

export type Identity = IdentityFailure | PersonIdentity | KeyIdentity;

export function getIdentity(request: unknown): Promise<Identity>;
export function requireIdentity(request: unknown): Promise<Response | PersonIdentity | KeyIdentity>;
