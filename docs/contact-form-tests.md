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
