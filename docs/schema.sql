CREATE TABLE IF NOT EXISTS btb_enquiries (
  id text PRIMARY KEY,
  created timestamptz NOT NULL,
  email text NOT NULL,
  payload jsonb NOT NULL,
  notification text NOT NULL
);
CREATE INDEX IF NOT EXISTS btb_recent ON btb_enquiries (created);
CREATE INDEX IF NOT EXISTS btb_sender ON btb_enquiries (email,created);
REVOKE ALL ON btb_enquiries FROM PUBLIC;
