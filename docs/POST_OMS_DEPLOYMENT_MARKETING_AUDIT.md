# SelloOMS Marketing Website — Post-OMS Deployment Audit & Minor-Fixes Report

> **Project:** `C:\Users\hp\OneDrive\Desktop\Mohit\sellooms-marketing` (`oms-website`)  
> **OMS Repo:** `C:\Users\hp\OneDrive\Desktop\Mohit\oms` (untouched)  
> **Final Verdict:** **READY AFTER EXTERNAL ACTIONS**

---

## 1. Every File Changed and Why

| File | Reason for Change |
|---|---|
| `src/components/marketing/MarketingHeader.tsx` | Updated desktop and mobile `Seller Login` CTAs from `https://app.sellooms.in` to `https://app.sellooms.in/login` to eliminate the extra `307` redirect hop. |
| `src/components/marketing/MarketingFooter.tsx` | Updated footer `Seller Login` CTA from `https://app.sellooms.in` to `https://app.sellooms.in/login`. |
| `next.config.ts` | Added `Strict-Transport-Security: max-age=31536000` in non-development (`NODE_ENV !== "development"`) while preserving `CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and `poweredByHeader: false`. |
| `src/app/privacy-policy/page.tsx` | Updated Sections 1, 3, 6, and 7 to accurately reflect that `www.sellooms.in` and `app.sellooms.in` are deployed on Vercel (with Supabase for the OMS backend), while preserving pre-launch legal review status and unverified KMS/WAF/backup/IRP disclosures. |
| `src/app/product/page.tsx` | Updated hero description, module heading, and `AWAITING_APPROVAL_OR_CONFIG` to reflect deployed Vercel/Supabase infrastructure while Amazon SP-API and Easy Ship approvals remain pending. |
| `src/app/amazon-integration/page.tsx` | Updated Line 73 from `(production deployment pending)` to `(Amazon production approval pending)`. |
| `docs/VERCEL_DEPLOYMENT_AND_SECURITY.md` | Replaced outdated `sellooms.com` / `app.sellooms.com` references with `www.sellooms.in`, `sellooms.in`, and `app.sellooms.in`. |
| `docs/AMAZON_COMPLIANCE_CHECKLIST.md` | Replaced outdated `sellooms.com` / `app.sellooms.com` references with `www.sellooms.in` and `app.sellooms.in`. |
| `README.md` | Updated `https://sellooms.com` reference to `https://www.sellooms.in`. |

---

## 2. Before / After Behavior of Each CTA

| CTA | Location | Before | After |
|---|---|---|---|
| `Seller Login` | Header (Desktop & Mobile) & Footer | `https://app.sellooms.in` (`307` → `/login?redirectTo=%2F`) | `https://app.sellooms.in/login` (direct `200`) |
| `Open SelloOMS App` | Homepage, Product, Amazon Integration, Pricing, About | `https://app.sellooms.in` | `https://app.sellooms.in` (preserved; redirects unauthenticated users `307` → `/login?redirectTo=%2F`) |
| Registration (`/register`) | Not placed in marketing nav | N/A | Verified live at `https://app.sellooms.in/register` (`200`); `/signup` (`404`) is not used anywhere. |

---

## 3. Canonical-Domain & Metadata Results

- **Canonical Marketing Domain:** `https://www.sellooms.in` (aligned with live apex `https://sellooms.in` `308` → `https://www.sellooms.in/`).
- **Consistent Across:** `layout.tsx` (`metadataBase`), all 8 page `alternates.canonical` and `openGraph.url` tags, `sitemap.ts` (all 8 URLs), and `robots.ts` (`Sitemap: https://www.sellooms.in/sitemap.xml`).
- **Remaining `.com` Scan:** Zero `sellooms.com` references remain in `src/`, `README.md`, `docs/VERCEL_DEPLOYMENT_AND_SECURITY.md`, or `docs/AMAZON_COMPLIANCE_CHECKLIST.md`.

---

## 4. HSTS Configuration & Live Verification Status

- **Local Production Build (`npx next start -p 3014`):**
  - `Strict-Transport-Security: max-age=31536000` (without `includeSubDomains` or `preload`) verified on `/`.
  - Existing `Content-Security-Policy` (no `unsafe-eval`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy` preserved.
- **Live Domains Verified (Prior to Pushing These Local Edits):**
  - `https://sellooms.in` → `308` (`Location: https://www.sellooms.in/`)
  - `https://www.sellooms.in` → `200` (Vercel currently serves `Strict-Transport-Security: max-age=63072000` from previous commit)
  - `https://app.sellooms.in` → `307` (`Location: /login?redirectTo=%2F`)
  - `https://app.sellooms.in/login` → `200`
  - `https://app.sellooms.in/register` → `200`
- *Note: The local edits in Section 1 have not yet been committed, pushed, or deployed to Vercel.*

---

## 5. Build, Lint & Typecheck Results

- `git diff --check`: **Passed** (exit `0`)
- `npm run typecheck` (`tsc --noEmit`): **Passed** (exit `0`)
- `npm run lint` (`eslint .`): **Passed** (exit `0`)
- `npm test` (`node --test tests/*.test.mjs`): **Passed** (`12/12` passed, exit `0`)
- `npm run build` (`next build`): **Passed** (exit `0`)
- Local production routes (`/`, `/product`, `/amazon-integration`, `/pricing`, `/about`, `/contact`, `/privacy-policy`, `/terms`, `/sitemap.xml`, `/robots.txt`): all **`200`**.

---

## 6. Remaining Issues / External Actions

1. **Git Commit, Push & Vercel Redeploy:** Commit and push these changes in `sellooms-marketing` (`oms-website`) so Vercel (`oms-website-hazel`) serves the updated `Seller Login` links, deployment wording, and `next.config.ts` HSTS header on `https://www.sellooms.in`.
2. **Legal Review:** Complete qualified Indian legal review of `/privacy-policy` and `/terms`, and update hosting regions and effective dates before commercial launch.
3. **Amazon SP-API & Appstore Approval:** Submit Developer Profile, API role requests, and Selling Partner Appstore listing.

---

## 7. Final Verdict

**READY AFTER EXTERNAL ACTIONS**
