# ADR-001: Local S0/S1 stack

- Status: accepted for this task's implementation.
- Date: 2026-12-12.
- Scope: synthetic-data S0/S1 on Owner's Docker Desktop; no production deployment.

## Decision

- React 19, Vite 8, TypeScript 7, Node.js 26, PostgreSQL 17, Docker Compose.
- One Node modular monolith serves `/api` and compiled browser assets on the same origin. PostgreSQL is the only business data store.
- Use Node HTTP core for the small scoped API. Use `pg` parameterized queries and one checked-out client per transaction.
- Hash passwords with Node `scrypt`; store only hashes, random session token hashes, and session CSRF tokens in PostgreSQL. Recheck current action and group scope on the server.
- Use immutable operation IDs and payload hashes for attendance. Persist attendance, event, audit, and operation result in one transaction.
- Store instants as `timestamptz`; seed 9A fixture times with explicit `+07:00`. Use PostgreSQL clock for writes and a server scheduler for close/finalize.
- Lock npm dependencies in `package-lock.json`; pin PostgreSQL and Node images to tested registry digests.
- Compose binds the app and local DB test port to loopback by default. PostgreSQL data lives in tmpfs; there is no named volume. A bridge network lets Docker Desktop forward those loopback ports.

## Consequences

- Local app URL is `http://127.0.0.1:3000`; device testing needs an Owner-selected LAN bind address and no router port-forwarding.
- `docker compose down` discards the synthetic database fixture. Never use `docker compose down -v` for this task.
- This local HTTP setup is not approved for real student data, public access, or production. SEC remains NOT VERIFIED.
- Node 26 is the tested local runtime line; both container stages use the OCI digest observed in the first successful build.

## 2026-12-13 — session and test isolation

The local session has an absolute 12-hour expiry. Logout revokes its database token. Authorization is read again for each request. Only the support attendance mark grant for 9A can be toggled in the UI. Seed does not restore a revoked grant. Mother accounts have shell access only in this slice. Production recovery and MFA are outside the task. For a full fake reset use the volatile Compose fixture reset documented in RUN_LOCAL. Stopping the database discards tmpfs, even without removing containers.

Use a separate, disposable PostgreSQL instance on loopback 55433 for tests. Each run creates a random schema, verifies current_schema and removes only that schema. Test dates are synthetic. Edge runs headless. Three browser contexts do not establish three-device acceptance. No business data is kept in browser storage.

For local scope the incremental service purchases for hosting/API, database, storage, backup and logs are each 0 VND (total 0). Existing hardware, domain, AI subscriptions and outside notifications are excluded. This is not a production quote. The 100,000–300,000 VND monthly hosting target and actual provider selection remain for O-10/S7.
