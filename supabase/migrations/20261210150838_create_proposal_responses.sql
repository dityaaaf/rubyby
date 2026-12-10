/*
# Create proposal_responses table

1. Plain-English explanation
   This table stores the answer the girlfriend gives when she is asked
   "Will you be my girlfriend?" on the proposal website. It records what
   she answered (yes / no), an optional message she wants to leave,
   and when she answered. The website also reads the latest answer so the
   couple can look back at it later.

2. New Tables
   - `proposal_responses`
     - `id` (uuid, primary key, auto-generated)
     - `answer` (text, not null): either 'yes' or 'no'
     - `message` (text, optional): a short note the girlfriend can leave with her answer
     - `created_at` (timestamp, default now): when the answer was given

3. Modified Tables
   - None.

4. Security
   - Enable Row Level Security (RLS) on `proposal_responses`.
   - This is a single-tenant, no-sign-in website: both partners are meant to
     see and write responses without logging in, so policies target
     `anon` + `authenticated` and simply allow CRUD on this one table.
   - Grant SELECT, INSERT, UPDATE, DELETE to `anon` and `authenticated`
     so the Data API can reach the table.

5. Important notes
   - No user_id / auth coupling: this is intentionally a shared, private-by-obscurity
     proposal page, not a multi-user app.
*/
CREATE TABLE IF NOT EXISTS proposal_responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  answer text NOT NULL CHECK (answer IN ('yes', 'no')),
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE proposal_responses ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON proposal_responses TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can view responses" ON proposal_responses;
CREATE POLICY "Anyone can view responses"
ON proposal_responses FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can add a response" ON proposal_responses;
CREATE POLICY "Anyone can add a response"
ON proposal_responses FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can update responses" ON proposal_responses;
CREATE POLICY "Anyone can update responses"
ON proposal_responses FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can remove responses" ON proposal_responses;
CREATE POLICY "Anyone can remove responses"
ON proposal_responses FOR DELETE
TO anon, authenticated
USING (true);
