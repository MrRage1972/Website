# Development security test plan

- Test valid, expired, malformed and replayed recovery links with a disposable test account and actual Supabase redirect configuration. Verify ordinary existing sessions cannot open the form; verify update and recovery session sign-out. Do not deploy until successful.
- Verify server-side password minimum and breach protections; six-character client minimum currently unchanged pending backend alignment.
- Pin and verify the Supabase JS dependency before production; evaluate CSP and integrity checking.
- Test contact and signup only with authorized test submissions; verify separate endpoints, retention, consent and unsubscribe operations.
- Test mobile menu keyboard controls, reduced motion, form announcements and visual contrast.
- Verify provider data flows, legal policies, App Store pricing and deletion claims.
