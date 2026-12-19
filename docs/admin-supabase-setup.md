# Admin dashboard setup (Supabase)

The admin UI uses Supabase Auth. Plant and garden-condition CRUD is intentionally waiting for the project's real table and column names.

## Frontend environment

Copy `frontend/.env.example` to `frontend/.env`, then set:

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
```

These values are safe for a browser application only when Row Level Security (RLS) is enabled on every exposed table. Never put a `service_role` key in a `VITE_` variable or commit it to the repository.

## Administrator access

The login accepts Supabase Auth accounts whose server-managed `app_metadata.role` is `admin`. Visitor accounts are signed out and denied dashboard access. Do not store this role in `user_metadata`, because users can change their own user metadata.

Provision the administrator and assign the app metadata claim only through a trusted Supabase administrative process. Do not add public registration or a client-side role editor.

## Data access requirements

Before enabling plant or garden-condition CRUD:

1. Provide the actual table names, columns, relationships, and storage bucket details.
2. Enable RLS for each table and bucket used by the admin.
3. Add policies that allow the administrator claim and deny writes from visitor accounts.
4. Confirm the actual public read policies so the existing website continues to work.

The dashboard must use the Supabase publishable/anon key and the signed-in administrator session. It must never use a service role key in the browser.
