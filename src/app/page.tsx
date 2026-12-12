import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  ClipboardCheck,
  FileSpreadsheet,
  PackageCheck,
  RotateCcw,
  ShoppingCart,
  Store,
} from "lucide-react";
import { getMarketingPublicationFlags } from "@/lib/publication";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "SelloOMS — Manage All E-commerce Orders From One Dashboard",
  description:
    "SelloOMS helps Indian multi-channel e-commerce sellers manage orders, inventory, picklists, shipments, returns, quality control, and settlement reconciliation from one dashboard.",
  alternates: {
    canonical: "https://www.sellooms.in/",
  },
  openGraph: {
    title: "SelloOMS — Manage All E-commerce Orders From One Dashboard",
    description:
      "Unified order, inventory, fulfilment, returns, and settlement operations for Indian e-commerce sellers.",
    url: "https://www.sellooms.in/",
    siteName: "SelloOMS",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const WORKFLOW_CARDS = [
  {
    title: "Orders",
    description:
      "Centralize order visibility, SKU mapping, status tracking, and cancellation handling in one workspace.",
    icon: ShoppingCart,
  },
  {
    title: "Inventory",
    description:
      "Track on-hand, reserved, and damaged stock through a structured warehouse ledger.",
    icon: Boxes,
  },
  {
    title: "Picklists",
    description:
      "Group pending orders into picklists to organize warehouse picking and packing.",
    icon: ClipboardCheck,
  },
  {
    title: "Shipments",
    description:
      "Record shipment dispatches, AWB references, and delivery status updates.",
    icon: PackageCheck,
  },
  {
    title: "Returns & Quality Control",
    description:
      "Manage customer-initiated returns, RTO receipts, short-receipt closures, and item-level QC dispositions.",
    icon: RotateCcw,
  },
  {
    title: "Finance & Settlements",
    description:
      "Import marketplace settlement reports, track discrepancies, and record seller-reported payouts with evidence.",
    icon: FileSpreadsheet,
  },
] as const;

export default function MarketingHomePage() {
  const flags = getMarketingPublicationFlags();

  return (
    <div className="bg-white text-[#0F172A]">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50/80 to-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-24">
          <div className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#4F46E5]">
              Order Management for Indian E-commerce Sellers
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl">
              Manage All E-commerce Orders From One Dashboard.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Selling across marketplaces creates fragmented spreadsheets, disconnected stock counts,
              and manual return tracking. SelloOMS brings orders, warehouse inventory, picklists,
              shipments, returns QC, and settlement reconciliation into one structured workspace.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button
                asChild
                size="lg"
                className="bg-[#4F46E5] text-white hover:bg-[#4338CA] focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
              >
                <a href="https://app.sellooms.in">
                  Open SelloOMS App
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              {flags.publishProduct ? (
                <Button asChild size="lg" variant="outline">
                  <Link href="/product">Explore Product</Link>
                </Button>
              ) : (
                <Button asChild size="lg" variant="outline">
                  <a href="#workflows">Explore Product</a>
                </Button>
              )}
            </div>
          </div>

          {/* Non-data-bearing structural UI preview */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Operations Overview
                </span>
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-[#4F46E5]">
                  Workspace Scoped
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {["Orders", "Inventory", "Fulfilment", "Returns & QC"].map((label) => (
                  <div
                    key={label}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 p-3"
                  >
                    <p className="text-xs font-medium text-slate-600">{label}</p>
                    <div className="mt-2 h-2 w-16 rounded bg-indigo-200" />
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-lg border border-slate-200 p-3">
                <p className="text-xs font-semibold text-[#0F172A]">
                  Connected Marketplace Workflow
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Manual CSV/XLSX order &amp; settlement imports available today; Amazon India
                  integration in progress pending external approval.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Overview */}
      <section id="workflows" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            Core Operational Workflows
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Built around real Indian e-commerce operations—from order intake and warehouse picking
            to returns inspection and settlement reconciliation.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WORKFLOW_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-sm"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-[#4F46E5]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[#0F172A]">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Amazon Integration Introduction */}
      <section className="border-t border-slate-200 bg-slate-50/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
              <Store className="h-4 w-4" />
              Amazon India Integration
            </div>
            <h2 className="text-2xl font-bold text-[#0F172A]">
              Preparing Direct Amazon India Order &amp; Easy Ship Workflows
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              SelloOMS includes foundational non-PII Amazon order synchronization work, with
              Amazon Easy Ship for India planned next. Production availability remains subject to
              external Amazon application approval and seller onboarding.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            {flags.publishAmazonIntegration && (
              <Button asChild variant="outline">
                <Link href="/amazon-integration">
                  Amazon Integration Details
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            )}
            <Button asChild className="bg-[#4F46E5] text-white hover:bg-[#4338CA]">
              <a href="https://app.sellooms.in">Open SelloOMS App</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Development Status & Free Pricing */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              Free During Development
            </span>
            <h2 className="text-2xl font-bold text-[#0F172A]">
              Currently Free for Early Development &amp; Testing
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              SelloOMS is independently developed and operated by Mohit Zalavadiya for
              independent Indian e-commerce sellers. The software is currently under active
              local development and is free to use for now.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button asChild variant="outline">
              <Link href="/pricing">View Pricing</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">Contact Support</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
