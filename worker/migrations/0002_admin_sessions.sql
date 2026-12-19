-- Admin credentials are stored as a Cloudflare Worker secret, not in D1.
-- This migration reserves no user data tables; sessions use short-lived signed tokens.
SELECT 1;
