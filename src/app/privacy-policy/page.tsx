import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for SelloOMS, an Order Management System independently developed and operated by Mohit Zalavadiya.",
  alternates: {
    canonical: "https://www.sellooms.in/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy — SelloOMS",
    description:
      "How SelloOMS handles account, workspace, order, inventory, and Amazon Selling Partner API information.",
    url: "https://www.sellooms.in/privacy-policy",
    siteName: "SelloOMS",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="space-y-3 border-b border-slate-200 pb-8">
        <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#4F46E5]">
          Privacy Policy
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
          SelloOMS Privacy Policy
        </h1>
        <p className="text-sm text-slate-600">
          <strong>Status:</strong> Pre-launch draft prepared for independent review prior to
          production launch. <strong>Effective Date:</strong> Pending production launch.
        </p>
      </header>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-700">
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">1. Introduction and Scope</h2>
          <p>
            This Privacy Policy describes how <strong>SelloOMS</strong> collects, uses, stores,
            and protects information across the SelloOMS public marketing website and the
            SelloOMS Order Management System (OMS) application. SelloOMS is currently under
            development and running locally; there are no live production seller accounts at
            this time.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">2. Operator Identity</h2>
          <p>
            SelloOMS is independently developed and operated by{" "}
            <strong>Mohit Zalavadiya</strong>, an individual developer based in India. SelloOMS
            is not currently an incorporated company. For privacy or data inquiries, contact{" "}
            <a
              href="mailto:mhzalavadiya1504@gmail.com"
              className="font-medium text-[#4F46E5] hover:underline"
            >
              mhzalavadiya1504@gmail.com
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">3. Information Collected</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong>Marketing Website:</strong> The public marketing website does not require
              login, does not set tracking cookies, and does not run third-party analytics
              scripts. If you email us directly, we receive your email address and message
              content. When the website or application is hosted, infrastructure providers
              may automatically process technical information through standard server or edge
              logs—potentially including IP addresses, browser or device information, request
              timestamps, and diagnostic information. Because production deployment is pending,
              these logs are not currently collected by a live production deployment, and
              actual provider logging practices will be confirmed before launch.
            </li>
            <li>
              <strong>Account &amp; Workspace Information (OMS App):</strong> Seller account
              identifiers (such as name, email, and workspace membership) needed to
              authenticate and isolate each seller&apos;s workspace.
            </li>
            <li>
              <strong>Marketplace Authorization &amp; Amazon Information:</strong> When a seller
              authorizes Amazon Selling Partner API (SP-API) access via Amazon&apos;s OAuth
              consent flow, SelloOMS receives authorization codes and refresh tokens, along
              with seller marketplace identifiers.
            </li>
            <li>
              <strong>Seller Order, Inventory &amp; Operational Information:</strong> Order
              statuses, SKUs, quantities, proceeds/payment method classifications, fulfillment
              statuses, warehouse stock movements, picklists, returns, QC inspection records,
              and seller-uploaded CSV/XLSX settlement reports.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            4. Buyer Personal Information Distinction
          </h2>
          <p>
            SelloOMS does <strong>not</strong> currently process live Amazon buyer personally
            identifiable information (PII). In the current OMS codebase, Amazon order
            synchronization is configured to request only non-PII data sections (proceeds,
            fulfillment, and payment) and does not request buyer name or shipping address
            fields from Amazon SP-API. While the underlying database schema contains optional
            nullable customer and shipping-address columns for potential non-Amazon or manual
            order flows, Amazon SP-API buyer PII ingestion is not enabled and would require
            explicit Amazon approval and additional safeguards before any future activation.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            5. Purposes of Processing &amp; Data Minimization
          </h2>
          <p>
            Information is processed solely to provide order management, inventory ledger
            tracking, picklist/shipment workflows, returns quality control, settlement
            reconciliation, and seller-authorized marketplace synchronization. SelloOMS requests
            only the minimum data fields required for these operational workflows.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            6. Storage, Encryption &amp; Access Controls
          </h2>
          <p>
            In the current local OMS codebase, marketplace OAuth refresh tokens are encrypted
            using AES-256-GCM authenticated encryption with additional authenticated data (AAD)
            binding, OAuth state parameters are HMAC-SHA256 signed with short expiration
            windows, workspace queries are scoped to the authenticated seller&apos;s workspace,
            and background worker logs redact sensitive keys such as tokens, secrets, and
            connection strings.
          </p>
          <p className="text-slate-600">
            <strong>Important Development Disclosure:</strong> An external Key Management
            Service (KMS), production Web Application Firewall (WAF), and production backup
            encryption/restore procedures are not yet active or verified in a live production
            environment.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            7. Third-Party Service Providers (Planned)
          </h2>
          <p>
            <strong>Vercel</strong> (application hosting and planned Firewall/WAF) and{" "}
            <strong>Supabase</strong> (planned database and authentication provider) have been
            selected as the planned infrastructure providers for SelloOMS. Production
            deployment is pending, so these providers do not currently process live production
            seller data for SelloOMS. Final hosting regions, applicable services, and
            data-processing arrangements will be verified and updated in this policy prior to
            public launch.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            8. Data Sharing and International Transfers
          </h2>
          <p>
            SelloOMS does not sell seller or marketplace data. Data is shared only with
            authorized infrastructure sub-processors (once deployed) as necessary to operate
            the service, with Amazon when executing seller-authorized SP-API requests, or when
            required by applicable law.
          </p>
          <p>
            Information may be processed by infrastructure providers in the locations where
            their services operate. Depending on the final hosting and database
            configuration, information may be processed or transferred outside India;
            SelloOMS does not currently claim that all data is stored exclusively in India.
            Actual provider locations, applicable processing arrangements, and any required
            safeguards will be confirmed before production launch.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            9. Data Retention, Deletion &amp; Backups
          </h2>
          <p>
            Sellers may request disconnection of marketplace accounts or deletion of workspace
            data by emailing{" "}
            <a
              href="mailto:mhzalavadiya1504@gmail.com"
              className="font-medium text-[#4F46E5] hover:underline"
            >
              mhzalavadiya1504@gmail.com
            </a>
            . Automated scheduled PII deletion and automated self-serve workspace deletion are
            planned future capabilities and are not yet implemented or verified. Production
            backup and encryption arrangements are also not yet verified; once production
            backup systems are configured, backups may retain deleted information for their
            applicable cycle, and operational logs may retain limited information under their
            applicable retention cycle. Concrete retention periods will be published once
            production policies are established.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">10. Security Incidents</h2>
          <p>
            Production monitoring and incident-response escalation procedures are being
            prepared ahead of launch and are not yet operational. In the event of a confirmed
            security incident affecting seller or marketplace data, Mohit Zalavadiya will
            investigate, mitigate, and notify affected sellers and applicable marketplace
            partners (including Amazon&apos;s security team within required reporting windows)
            as required by applicable agreements and Indian law. Applicable statutory
            reporting obligations and timelines under Indian law remain subject to qualified
            Indian legal review prior to production launch.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            11. User Rights &amp; Grievance Handling
          </h2>
          <p>
            SelloOMS is designed with the Digital Personal Data Protection Act, 2023 (DPDP
            Act) and applicable Indian information-technology rules in mind. Users may contact{" "}
            <a
              href="mailto:mhzalavadiya1504@gmail.com"
              className="font-medium text-[#4F46E5] hover:underline"
            >
              mhzalavadiya1504@gmail.com
            </a>{" "}
            to request access, correction, or deletion of their account data, or to withdraw
            marketplace authorization. Applicable DPDP Act lawful-basis and notice wording,
            grievance-handling and designation requirements under Indian IT Rules, and formal
            response timelines remain subject to qualified Indian legal review before launch.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">12. Policy Updates</h2>
          <p>
            This Privacy Policy will be reviewed and updated prior to public production launch
            and whenever material changes occur in data-processing practices or
            infrastructure providers. View our{" "}
            <Link href="/terms" className="font-medium text-[#4F46E5] hover:underline">
              Terms of Service
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="font-medium text-[#4F46E5] hover:underline">
              Contact
            </Link>{" "}
            page for more details.
          </p>
        </section>
      </div>
    </div>
  );
}
