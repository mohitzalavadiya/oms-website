import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Ban, CheckCircle2, Clock, ShieldAlert } from "lucide-react";
import { getMarketingPublicationFlags } from "@/lib/publication";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const flags = getMarketingPublicationFlags();
  return {
    title: "Product",
    description:
      "Explore SelloOMS order management, warehouse inventory ledger, picklists, shipments, returns QC, and settlement reconciliation.",
    alternates: {
      canonical: "https://www.sellooms.in/product",
    },
    openGraph: {
      title: "Product — SelloOMS",
      description:
        "Order management, warehouse inventory ledger, picklists, shipments, returns QC, and settlement reconciliation for Indian e-commerce sellers.",
      url: "https://www.sellooms.in/product",
      siteName: "SelloOMS",
      type: "website",
    },
    robots: {
      index: flags.publishProduct,
      follow: flags.publishProduct,
    },
  };
}

const AVAILABLE_MODULES = [
  {
    name: "Order Management & Visibility",
    details:
      "Workspace-scoped order list and detail views, external SKU mapping, and status/cancellation tracking.",
  },
  {
    name: "Warehouse Inventory Ledger",
    details:
      "Single-warehouse stock ledger tracking on-hand, reserved, and damaged quantities with opening stock, receipts, adjustments, and write-offs.",
  },
  {
    name: "Picklists & Shipments",
    details:
      "Picklist generation for pending orders, packing workflows, and shipment/AWB dispatch tracking.",
  },
  {
    name: "Returns & Quality Control",
    details:
      "Customer-initiated returns (CIR), RTO tracking, short-receipt closure, and 6-way QC inspection with private evidence upload.",
  },
  {
    name: "Finance, Settlements & Reconciliation",
    details:
      "CSV/XLSX settlement report imports, discrepancy tracking, and seller-reported bank payouts with evidence attachment (automated bank-feed verification is not available).",
  },
  {
    name: "Operational Reporting",
    details:
      "Core order, inventory, and channel operational visibility built on workspace-scoped ledger records.",
  },
] as const;

const AWAITING_APPROVAL_OR_CONFIG = [
  "Amazon India SP-API OAuth seller authorization and non-PII order synchronization (implemented in the OMS codebase; awaiting external Amazon application approval).",
  "Vercel Firewall/WAF rules, external KMS, and independent security verification (hosting deployed on Vercel with Supabase for the OMS backend; hardening checks ongoing).",
] as const;

const PLANNED_FEATURES = [
  "Amazon India Easy Ship workflow (eligible order visibility, package dimensions/weight, pickup scheduling, and labels where supported—pending Amazon approval).",
  "Automated data retention and scheduled deletion workflows for marketplace records.",
  "Expanded operational analytics sub-reports.",
] as const;

const NOT_SUPPORTED = [
  "Amazon FBA (Fulfillment by Amazon), Seller Flex, Self Ship, and Drop-off fulfillment methods.",
  "Direct buyer PII ingestion from Amazon SP-API (not requested in current sync configuration).",
  "Automated bank-feed verification for seller payouts.",
] as const;

export default function MarketingProductPage() {
  const flags = getMarketingPublicationFlags();
  if (!flags.publishProduct) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <div className="space-y-4">
        <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#4F46E5]">
          Product Overview
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
          Built for Day-to-Day Indian E-commerce Operations
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-slate-600">
          SelloOMS is deployed on Vercel for pre-launch evaluation while active development
          and external approvals continue. It focuses on accurate order, inventory, fulfilment,
          returns, and settlement workflows for single-owner seller workspaces—without claiming
          marketplace approvals that remain pending.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild className="bg-[#4F46E5] text-white hover:bg-[#4338CA]">
            <a href="https://app.sellooms.in">
              Open SelloOMS App
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
          {flags.publishAmazonIntegration && (
            <Button asChild variant="outline">
              <Link href="/amazon-integration">Amazon Integration</Link>
            </Button>
          )}
          <Button asChild variant="outline">
            <Link href="/pricing">Pricing (Free)</Link>
          </Button>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#0F172A]">
          Available in the Current Implementation
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {AVAILABLE_MODULES.map((mod) => (
            <div key={mod.name} className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4F46E5]" />
                {mod.name}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{mod.details}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-6">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
          <ShieldAlert className="h-4 w-4 text-[#4F46E5]" />
          Implemented — Awaiting External Approval or Configuration
        </div>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
          {AWAITING_APPROVAL_OR_CONFIG.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-slate-50/70 p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
            <Clock className="h-4 w-4 text-amber-600" />
            Planned Capabilities
          </div>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
            {PLANNED_FEATURES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 bg-slate-50/70 p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
            <Ban className="h-4 w-4 text-slate-600" />
            Not Currently Supported
          </div>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
            {NOT_SUPPORTED.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
