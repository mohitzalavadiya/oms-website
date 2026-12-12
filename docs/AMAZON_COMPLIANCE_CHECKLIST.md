# Amazon SP-API Public Developer Readiness & Security Matrix (Internal)

> **Important:** Passing a website readiness checklist does **not** guarantee Amazon SP-API approval. Public developers must also list their application in the **Selling Partner Appstore** under the Solution Provider Agreement (tracked as a separate external release/approval milestone).

## Part A — Website Compliance Checklist

| Requirement | Status | Notes / Action |
|---|---|---|
| Independently hosted & maintained | **Implemented (Local)** / Awaiting deployment | Standalone Next.js app ready for Vercel (`www.sellooms.in`). |
| Accessible without login | **Implemented & Tested** | All 8 routes require no authentication. |
| No "under construction" pages | **Implemented** | All 8 pages have complete, accurate content. |
| Clear functionality & pricing (Free) | **Implemented** | `/product` and `/pricing` clearly state capabilities and Free status. |
| Developer identity & logo match profile | **Implemented (Verify Profile)** | Displays SelloOMS + **Mohit Zalavadiya** consistently. |
| Direct contact mechanism | **Implemented** | `/contact` provides `mailto:mhzalavadiya1504@gmail.com`. |
| Comprehensive Privacy Policy & Terms | **Implemented (Needs Legal Review)** | `/privacy-policy` and `/terms` drafted honestly; legal review recommended before commercial launch. |
| Valid HTTPS & SSL certificate | **Awaiting Domain & Deployment** | Requires live Vercel deployment on `www.sellooms.in`. |
| Appstore listing & Amazon review | **Awaiting Amazon Review** | Separate Selling Partner Appstore submission required. |

## Part B — Security Compliance Matrix (Including Aug 25, 2026 Policy Updates)

| Control | Requirement | Current Evidence | Status | Scope | Owner & Evidence to Collect |
|---|---|---|---|---|---|
| **WAF & Network Protection** | WAF on internet-facing endpoints (Aug 25, 2026); firewalls/ACLs | None in repo | **Planned / External** | Infrastructure (Vercel) | Mohit Zalavadiya — Configure Vercel Firewall/WAF on `www.sellooms.in` & `app.sellooms.in`; verify plan supports required rules; export config screenshots. |
| **Device & Endpoint Protection** | Anti-malware updated monthly; 15-min screen lock; 10-attempt lockout (Aug 25, 2026) | Not in repo | **Missing (Process)** | Operational (Dev Device) | Mohit Zalavadiya — Enable Windows Defender, BitLocker, 15-min lock, 10-attempt lockout; keep screenshot log. |
| **Unique User Access & MFA** | Unique IDs; MFA on all cloud/code/DB accounts | Solo developer | **Planned / External** | Infrastructure | Mohit Zalavadiya — Enforce MFA on GitHub, Vercel, Supabase, Gmail, Seller Central; save MFA screenshots. |
| **Credential Encryption at Rest** | Encrypt LWA secrets & refresh tokens; no hardcoded secrets | `oms` `credential-vault.ts` (`AES-256-GCM`) | **Implemented (Local OMS)** | OMS Application | Mohit Zalavadiya — Store master keys in Vercel/host secret manager; document key rotation; external KMS (`v2`) planned. |
| **Encryption in Transit** | TLS 1.2+ everywhere | Local HTTP only | **Awaiting Deployment** | Infrastructure | Mohit Zalavadiya — Verify Vercel TLS 1.2/1.3 & SSL Labs grade after launch. |
| **Storage & Backup Encryption** | Encrypted DB volumes & encrypted backups + restore test | Not in repo | **Planned / External** | Infrastructure (Supabase) | Mohit Zalavadiya — Verify Supabase encryption at rest & backup/restore logs (or encrypted `pg_dump` on Free plan). |
| **Security Logging & Monitoring** | 12-mo retention, bi-weekly review, no PII in logs, anomaly alarms | `oms` worker logger redacts secrets | **Partial** | OMS + Infra | Mohit Zalavadiya — Connect 12-mo immutable log sink, add rate/error alarms, keep bi-weekly review log. |
| **Incident Response & 24h Notification** | Documented IRP, 6-mo review, notify `security@amazon.com` within 24h | None | **Missing** | Operational Process | Mohit Zalavadiya — Maintain written IRP with `security@amazon.com` 24h SLA; review every 6 months. |
| **Vulnerability Scanning** | Pre-release code scan; 30-day infra & API scan (Aug 25, 2026) | None | **Missing** | CI / Infra | Mohit Zalavadiya — Run `npm audit` + Dependabot + monthly OWASP ZAP/Nuclei API scan; archive reports. |
| **Penetration Testing** | Annual independent pentest incl. APIs (Aug 25, 2026) when required | None | **Missing** | External | Mohit Zalavadiya — Schedule annual pentest prior to requesting restricted PII roles; retain signed report. |
| **Data Retention & Deletion** | Automated deletion / 30-day PII purge post-delivery | Manual request via email only | **Missing** | OMS Application | Mohit Zalavadiya — Implement automated workspace/marketplace data purge before enabling any PII flow. |
| **PII-Specific Controls** | Strict DPP Sec 2 safeguards for buyer PII | `oms` Amazon sync is **non-PII** (`PROCEEDS`, `FULFILLMENT`, `PAYMENT`) | **Non-PII Scope** | OMS Application | Mohit Zalavadiya — Keep Amazon sync strictly non-PII unless approved and full PII controls are verified. |
