# Contact form acceptance tests

Use a local preview of the latest branch. Use only synthetic test content and an owner-controlled email address for live submissions. Test both homepage and contact page.

1. Empty required fields and malformed email: browser blocks submission.
2. Contact page missing topic: browser blocks submission.
3. Valid synthetic submission: one POST to configured Formspree endpoint; button disabled while pending; success notice; form clears; confirm support mailbox receipt.
4. Offline/network failure: error notice, input retained, retry available.
5. Provider rejection: error notice, input retained, retry available.
6. Slow request: abort after 20 seconds, show network error, allow retry. An aborted request may already have reached the provider; check receipt before resubmitting.
7. JavaScript disabled: standard POST fallback; no personal information in query string.
8. Keyboard navigation and status announcements: verify in browser.

No live test submitted by assistant. Production release still gated on owner approval and privacy review.

## Isolated Chromium verification — 2026-12-07

Reconstructed index.html, contact.html, js/main.js, js/analytics.js from owner ZIP plus development changes; all four Git blob hashes matched branch. Direct file navigation blocked by environment. Tested exact extracted form markup and exact main.js in isolated Chromium using mocked fetch, accelerated timeout and retry timers. Both forms passed required-field validation, malformed email rejection, simulated success and reset, provider rejection, network failure, abort and retained inputs. Four mocked POSTs per form targeted expected endpoint; no uncaught page errors. No external requests or live submissions. Full-page integration, actual provider delivery, no-JS fallback, keyboard/assistive technology and production analytics still require verification.

## Owner-assisted live homepage test — 2026-12-07 Pacific

Owner reported successful redesigned homepage submission. Support mailbox search returned a new Formspree notification titled New Project Inquiry — RNV-TECH Website at 2026-12-08 03:00:48 UTC (December 7 7:00:48 PM PST), with null origin consistent with local preview. Exact test message was not visible in search preview and keyword search returned no match; notification is consistent with the reported test, but exact payload not independently verified. Dedicated contact page delivery remains pending. No assistant-generated live submission.

## Dedicated contact page live test — 2026-12-07 Pacific

Owner confirmed submission from dedicated contact page. Support mailbox search returned New Contact Message — RNV-TECH Website at 2026-12-08T03:06:40Z (December 7, 7:06 PM PST), with Business inquiry topic and null origin consistent with local preview. Both distinct redesigned form subjects now have matching owner-assisted submission and mailbox delivery evidence. Exact latest message body not independently checked. Full accessibility, no-JS fallback and production-domain behavior remain unverified.
