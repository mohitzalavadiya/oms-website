# Vercel Deployment & Security Readiness (Internal)

> **Status:** Planned architecture — not yet created, configured, or deployed.
> **Target Topology:**
> - `sellooms.com` → SelloOMS Marketing Website (Next.js on Vercel)
> - `www.sellooms.com` → Canonical 308 redirect to `sellooms.com`
> - `app.sellooms.com` → SelloOMS Seller OMS Application (separate Vercel project)
> - DNS: Vercel DNS planned (Cloudflare is **not** part of the selected architecture)

## 1. Account & Access Security
- [ ] Enable MFA (TOTP/hardware key) on Mohit Zalavadiya's Vercel account and linked GitHub account.
- [ ] Keep separate Vercel projects for `sellooms-marketing` and `oms` (`app.sellooms.com`).
- [ ] Separate **Production** and **Preview** environment variables; restrict preview deployments if needed.
- [ ] Store secrets exclusively in Vercel Environment Variables (never commit `.env` or `.env.local`).

## 2. Domain, DNS & HTTPS Setup (To Execute Later)
1. Create a new Vercel project linked to the `sellooms-marketing` repository.
2. Add `sellooms.com` and `www.sellooms.com` under **Project Settings → Domains**.
3. Configure `www.sellooms.com` to redirect to `sellooms.com`.
4. Point domain nameservers / DNS records to **Vercel DNS** as instructed by Vercel.
5. Wait for Vercel automatic Let's Encrypt TLS certificate provisioning and verify valid HTTPS on both `sellooms.com` and `www.sellooms.com`.
6. Configure production environment variables (`MARKETING_PUBLISH_PRODUCT=true`, `MARKETING_PUBLISH_AMAZON_INTEGRATION=true`, `MARKETING_PUBLISH_ABOUT=true` once approved).
7. **HSTS:** Only enable `Strict-Transport-Security: max-age=31536000; includeSubDomains` **after** `sellooms.com`, `www.sellooms.com`, and `app.sellooms.com` are all verified live over HTTPS.

## 3. Vercel Firewall / WAF & DDoS Readiness
- **DDoS Mitigation:** Vercel provides automatic platform-level DDoS mitigation.
- **Vercel WAF & Custom Rules:** Configure Vercel Firewall custom rules (rate limiting, IP/geo/method rules) for internet-facing endpoints, especially on `app.sellooms.com` APIs.
- **Plan Restriction Caveat:** Managed rulesets such as the **Vercel OWASP Core Ruleset** depend on the selected Vercel plan tier (not available on Hobby/free tiers). **Do not claim managed OWASP WAF is active unless the paid plan tier and ruleset are verified before Amazon production review.**
- **Request Monitoring & Log Retention:** Vercel Hobby/Pro plans have short built-in runtime log retention; configure an external log drain with **12-month retention** to meet Amazon SP-API logging requirements.

## 4. Deployment Verification & Rollback
- Verify `npm run build` succeeds in Vercel CI.
- Verify all 8 public routes, `/sitemap.xml`, `/robots.txt`, and security headers (`CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) over live HTTPS.
- **Rollback:** Use Vercel **Deployments → Instant Rollback** to revert to the last verified production deployment if an issue is detected.
