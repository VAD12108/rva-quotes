alter table leads add column if not exists insurance_optin_token_hash text;
alter table leads add column if not exists insurance_optin_at timestamptz;
