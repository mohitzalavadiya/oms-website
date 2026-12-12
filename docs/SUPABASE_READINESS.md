# Supabase Security & Backup Readiness (Internal)

> **Status:** Planned database/auth provider for the `oms` application — **not** used by `sellooms-marketing` at runtime, and production project is **not** yet configured.

## 1. Encryption & Region
- [ ] Select an appropriate Indian/nearby production region (do not document a region until selected and provisioned).
- [ ] Verify encryption at rest (AES-256 managed storage) and enforce TLS/SSL (`sslmode=require`) for all database connections.

## 2. Access Control & Key Protection
- [ ] Enable MFA on the Supabase account.
- [ ] Never expose `SUPABASE_SERVICE_ROLE_KEY` or `DATABASE_URL` in frontend bundles or `NEXT_PUBLIC_*` variables.
- [ ] Enforce database role separation and Row-Level Security (RLS) / workspace-scoped authorization in the OMS application.
- [ ] Configure Supabase network restrictions (IP allowlists where supported by the selected plan).
- [ ] Enable Supabase Auth rate limiting and account lockout controls.

## 3. Backup & Restore Strategy (Plan-Dependent)
- **Important:** Automated daily backups and Point-in-Time Recovery (PITR) are **not** included on Supabase's Free plan.
- If launching on the **Free plan**, implement a separate scheduled `pg_dump` encrypted export stored in restricted access storage, and document + test a **quarterly restore verification**.
- If using a **Pro/paid plan**, verify automated daily backups are enabled and test restore procedures periodically.

## 4. Monitoring
- Enable Supabase audit/query monitoring and alert on abnormal auth failures or connection spikes.
