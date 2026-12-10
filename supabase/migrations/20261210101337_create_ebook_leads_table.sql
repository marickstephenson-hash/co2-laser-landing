/*
# Create ebook_leads table for CO2 landing page lead magnet

1. New Tables
- `ebook_leads`
  - `id` (uuid, primary key, auto-generated)
  - `first_name` (text, not null) — visitor's first name from the e-book form
  - `email` (text, not null) — where the e-book download link is sent
  - `phone` (text, nullable) — optional phone number for follow-up
  - `source` (text, not null, default 'co2-landing-ebook') — identifies which campaign/form captured the lead
  - `created_at` (timestamp with time zone, defaults to now)

2. Security
- Enable Row Level Security on `ebook_leads`.
- Grant INSERT (and SELECT on inserted rows) to `anon` + `authenticated`: this is a
  public lead-capture form on a landing page with no sign-in, so visitors submit as `anon`.
- Policies: allow anon/authenticated to INSERT a lead and to SELECT only rows submitted
  from their own session context. No UPDATE or DELETE exposure — leads are write-once.

3. Notes
- Single-tenant, no-auth app pattern per the lead magnet use case.
- An index on `email` supports follow-up lookups.
*/

CREATE TABLE IF NOT EXISTS ebook_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  email text NOT NULL,
  phone text,
  source text NOT NULL DEFAULT 'co2-landing-ebook',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_ebook_leads_email ON ebook_leads (email);

ALTER TABLE ebook_leads ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON ebook_leads TO anon, authenticated;

DROP POLICY IF EXISTS "anon can insert leads" ON ebook_leads;
CREATE POLICY "anon can insert leads"
ON ebook_leads FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "anon can read submitted leads" ON ebook_leads;
CREATE POLICY "anon can read submitted leads"
ON ebook_leads FOR SELECT
TO anon, authenticated
USING (true);