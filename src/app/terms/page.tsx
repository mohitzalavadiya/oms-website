import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for SelloOMS, an Order Management System independently developed and operated by Mohit Zalavadiya.",
  alternates: {
    canonical: "https://www.sellooms.in/terms",
  },
  openGraph: {
    title: "Terms of Service — SelloOMS",
    description:
      "Terms of Service governing access to SelloOMS and seller-authorized marketplace workflows.",
    url: "https://www.sellooms.in/terms",
    siteName: "SelloOMS",
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="space-y-3 border-b border-slate-200 pb-8">
        <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#4F46E5]">
          Terms of Service
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
          SelloOMS Terms of Service
        </h1>
        <p className="text-sm text-slate-600">
          <strong>Status:</strong> Pre-launch draft prepared for qualified legal review prior
          to commercial production launch. <strong>Effective Date:</strong> Pending production
          launch.
        </p>
      </header>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-700">
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            1. Service Description &amp; Operator
          </h2>
          <p>
            SelloOMS is a SaaS Order Management System independently developed and operated by{" "}
            <strong>Mohit Zalavadiya</strong> (an individual developer) to help independent
            Indian e-commerce sellers manage orders, warehouse inventory, picklists, shipments,
            returns, quality control, and settlement reconciliation.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            2. Development, Beta &amp; Pricing
          </h2>
          <p>
            SelloOMS is currently under active development and is provided free of charge for
            now. Features may evolve, be limited, or experience downtime during development.
            No guarantee of uninterrupted availability is made at this stage.
          </p>
          <p>
            SelloOMS may introduce paid features or pricing in the future. If pricing is
            introduced, users will receive advance notice before new charges apply to their
            use of the service, and users may discontinue use before any new charges become
            applicable.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            3. Eligibility &amp; Account Responsibilities
          </h2>
          <p>
            To use SelloOMS, you must be at least 18 years old, have the legal capacity to
            enter into this agreement, and have authority to act on behalf of the seller
            business or entity you represent (eligibility wording pending qualified Indian
            legal review).
          </p>
          <p>
            You are responsible for maintaining the confidentiality of your SelloOMS login
            credentials and for all activities occurring within your workspace. You remain
            solely responsible for your seller accounts on third-party marketplaces (including
            Amazon India) and for complying with each marketplace&apos;s seller agreements and
            policies.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            4. Seller Authorization &amp; Amazon Integration Limitations
          </h2>
          <p>
            Any marketplace connection requires your explicit OAuth authorization. Amazon
            Selling Partner API (SP-API) integration is subject to external Amazon approvals
            and ongoing compliance with Amazon&apos;s policies. Initial Amazon shipping scope
            is planned for Amazon India Easy Ship only; FBA, Seller Flex, Self Ship, and
            Drop-off are not supported. SelloOMS is not endorsed by or affiliated with Amazon.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">5. Acceptable Use</h2>
          <p>
            You agree not to misuse SelloOMS, attempt unauthorized access to other
            workspaces, probe or bypass security controls, upload unlawful content, or use
            the software in violation of Indian law or marketplace terms.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">6. Data Handling</h2>
          <p>
            Your use of SelloOMS is also governed by our{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-[#4F46E5] hover:underline"
            >
              Privacy Policy
            </Link>
            , which explains how account, order, inventory, and marketplace authorization data
            are handled.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            7. Intellectual Property and Data License
          </h2>
          <p>
            All software, user interfaces, and branding associated with SelloOMS remain the
            intellectual property of Mohit Zalavadiya. You retain ownership of your business,
            order, inventory, and financial data uploaded or synced into your workspace.
          </p>
          <p>
            To enable the service, you grant Mohit Zalavadiya and authorized service
            providers a narrow, non-exclusive, limited-purpose permission to host, store,
            process, transmit, and otherwise handle your seller data solely as reasonably
            necessary to provide, maintain, secure, and support SelloOMS, subject to our{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-[#4F46E5] hover:underline"
            >
              Privacy Policy
            </Link>{" "}
            and applicable law. This permission does not grant rights to sell your data or
            use it for unrelated advertising or model training (wording pending qualified
            legal review).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            8. Availability, Suspension, Termination &amp; Data Handling
          </h2>
          <p>
            We may perform maintenance, update features, or suspend/terminate access if
            required for security, legal compliance, marketplace policy compliance, or breach
            of these Terms. You may stop using SelloOMS and revoke marketplace authorizations
            at any time.
          </p>
          <p>
            When you stop using SelloOMS or your access is terminated, your workspace data
            remains subject to our{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-[#4F46E5] hover:underline"
            >
              Privacy Policy
            </Link>{" "}
            (Section 9), which explains how to request deletion and how retention,
            backups, and operational logs are handled.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            9. Liability, Disclaimers &amp; Indemnity
          </h2>
          <p>
            To the extent permitted by applicable law, SelloOMS is provided on an &ldquo;as
            is&rdquo; and &ldquo;as available&rdquo; basis during development. Nothing in
            these Terms excludes or limits any non-waivable statutory rights you may have
            under applicable Indian consumer, privacy, or other laws. Final limitation-of-liability
            and indemnification terms remain pending qualified Indian legal review prior to
            commercial launch.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            10. Governing Law &amp; Dispute Handling
          </h2>
          <p>
            These Terms are governed by the laws of India. Subject to applicable law and final
            qualified legal review prior to commercial launch, courts in Surat, Gujarat, India
            are proposed as the jurisdiction for resolving disputes, following good-faith
            efforts to resolve any issue directly.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            11. Updates &amp; Contact Details
          </h2>
          <p>
            These Terms may be updated prior to and after production launch. Material changes
            may be communicated through a notice on the website or application and, where
            appropriate and available, by email to the registered account address. For
            questions, contact Mohit Zalavadiya at{" "}
            <a
              href="mailto:mhzalavadiya1504@gmail.com"
              className="font-medium text-[#4F46E5] hover:underline"
            >
              mhzalavadiya1504@gmail.com
            </a>{" "}
            or visit the{" "}
            <Link href="/contact" className="font-medium text-[#4F46E5] hover:underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
