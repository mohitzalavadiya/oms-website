import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMarketingPublicationFlags } from "@/lib/publication";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const flags = getMarketingPublicationFlags();
  return {
    title: "Amazon Integration",
    description:
      "How SelloOMS integrates with Amazon Selling Partner API (SP-API) for Amazon India Easy Ship workflows, subject to Amazon approvals.",
    alternates: {
      canonical: "https://www.sellooms.in/amazon-integration",
    },
    openGraph: {
      title: "Amazon Integration — SelloOMS",
      description:
        "Independent seller-authorized Amazon SP-API integration for Amazon India order visibility and planned Easy Ship workflows.",
      url: "https://www.sellooms.in/amazon-integration",
      siteName: "SelloOMS",
      type: "website",
    },
    robots: {
      index: flags.publishAmazonIntegration,
      follow: flags.publishAmazonIntegration,
    },
  };
}

export default function AmazonIntegrationPage() {
  const { publishAmazonIntegration } = getMarketingPublicationFlags();
  if (!publishAmazonIntegration) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <section className="max-w-3xl space-y-4">
        <p className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
          Amazon India Integration
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
          Seller-Authorized Amazon SP-API Integration
        </h1>
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
          SelloOMS is independently developed and operated software by Mohit Zalavadiya.
          It is designed to connect with Amazon through the official Amazon Selling Partner API
          (SP-API), bringing Amazon India order operations into one workspace. SelloOMS is not
          affiliated with, endorsed by, or certified by Amazon.
        </p>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-[#0F172A]">
              Order Synchronization &amp; Authorization
            </h2>
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-[#4F46E5]">
              Implemented Locally — Pending Approval
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Each seller must authorize SelloOMS independently through Amazon&apos;s OAuth consent
            flow. Only relevant and approved data is requested, and seller data is intended to
            remain isolated between workspaces.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>• Independent seller-initiated OAuth authorization</li>
            <li>• Non-PII order synchronization (proceeds, fulfillment, and payment data)</li>
            <li>• Encrypted token storage and workspace-scoped data isolation in the OMS codebase (Amazon production approval pending)</li>
            <li>• Production access and Selling Partner Appstore listing remain subject to Amazon approvals</li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-[#0F172A]">
              Amazon India Easy Ship
            </h2>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800">
              Planned — Subject to Approval
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            The initial Amazon shipping scope for SelloOMS is strictly{" "}
            <strong>Amazon India Easy Ship only</strong>. Easy Ship operational workflows remain
            planned and are not yet live in production.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            <li>• Eligible Easy Ship order visibility and package details</li>
            <li>• Pickup scheduling and shipping labels where supported</li>
            <li>• Subject to Amazon SP-API approvals and seller authorization</li>
          </ul>
        </div>
      </section>

      <section className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-base font-semibold text-[#0F172A]">
          Explicit Scope Boundaries
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          SelloOMS does not support or advertise Fulfillment by Amazon (FBA), Seller Flex,
          Self Ship, or Drop-off workflows. Restricted buyer personally identifiable information
          (PII) is not requested in the current Amazon order-sync configuration.
        </p>
      </section>

      <section className="mt-10 flex flex-wrap items-center gap-3">
        <a
          href="https://app.sellooms.in"
          className="inline-flex items-center rounded-md bg-[#4F46E5] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#4338CA]"
        >
          Open SelloOMS App
        </a>
        <Link
          href="/contact"
          className="inline-flex items-center rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Contact Support
        </Link>
      </section>
    </div>
  );
}
