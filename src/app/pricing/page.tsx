import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "SelloOMS pricing information. SelloOMS is currently under development and free for now.",
  alternates: {
    canonical: "https://www.sellooms.in/pricing",
  },
  openGraph: {
    title: "Pricing — SelloOMS",
    description:
      "SelloOMS is currently free while under active development for Indian e-commerce sellers.",
    url: "https://www.sellooms.in/pricing",
    siteName: "SelloOMS",
    type: "website",
  },
};

const INCLUDED_CAPABILITIES = [
  "Order management and SKU mapping",
  "Single-warehouse inventory ledger",
  "Picklists and shipment tracking",
  "Returns and 6-way quality control workflows",
  "CSV/XLSX settlement imports and reconciliation",
  "Amazon India SP-API integration (when approved and enabled)",
] as const;

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <section className="space-y-4">
        <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#4F46E5]">
          Pricing
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
          Current Pricing: Free
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          SelloOMS is currently under active development by Mohit Zalavadiya and is free
          to use for now. There are no paid tiers or subscription charges at this stage.
        </p>
      </section>

      <section className="mt-10 rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-slate-100 pb-6">
          <div>
            <h2 className="text-xl font-bold text-[#0F172A]">Early Development Access</h2>
            <p className="mt-1 text-sm text-slate-600">
              For independent Indian e-commerce sellers
            </p>
          </div>
          <div className="text-right">
            <span className="text-3xl font-bold text-[#0F172A]">Free</span>
            <p className="text-xs text-slate-500">During current development</p>
          </div>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {INCLUDED_CAPABILITIES.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
          Note: SelloOMS is currently under development and running locally while external
          infrastructure and Amazon approvals are being prepared. Pricing may change in the
          future; any future pricing model would be communicated clearly before taking effect.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild className="bg-[#4F46E5] text-white hover:bg-[#4338CA]">
            <a href="https://app.sellooms.in">Open SelloOMS App</a>
          </Button>
          <Button asChild variant="outline">
            <Link href="/contact">Contact Support</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
