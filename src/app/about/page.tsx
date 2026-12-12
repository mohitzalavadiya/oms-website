import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMarketingPublicationFlags } from "@/lib/publication";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const flags = getMarketingPublicationFlags();
  return {
    title: "About",
    description:
      "About SelloOMS, an Order Management System independently developed and operated by Mohit Zalavadiya for Indian e-commerce sellers.",
    alternates: {
      canonical: "https://www.sellooms.in/about",
    },
    openGraph: {
      title: "About — SelloOMS",
      description:
        "Learn about SelloOMS, independently developed and operated by Mohit Zalavadiya for independent Indian e-commerce sellers.",
      url: "https://www.sellooms.in/about",
      siteName: "SelloOMS",
      type: "website",
    },
    robots: {
      index: flags.publishAbout,
      follow: flags.publishAbout,
    },
  };
}

export default function AboutPage() {
  const { publishAbout } = getMarketingPublicationFlags();
  if (!publishAbout) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <section className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
          About SelloOMS
        </h1>
        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
          SelloOMS is a SaaS Order Management System independently developed and operated
          by <strong>Mohit Zalavadiya</strong>. It is built for independent Indian e-commerce
          sellers who need reliable order tracking, inventory control, warehouse picklists,
          returns and QC workflows, and financial reconciliation in one place.
        </p>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            Why SelloOMS Is Being Built
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Independent sellers often manage orders, warehouse stock, returns, and marketplace
            settlements across disconnected spreadsheets. SelloOMS aims to bring these core
            operational workflows together in a single, workspace-scoped dashboard.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-[#0F172A]">
            Independent Development &amp; Current Status
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            SelloOMS is currently under active development by Mohit Zalavadiya as an
            individual developer and is free to use for now while capabilities and external
            marketplace approvals are being completed.
          </p>
        </div>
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
          Contact Mohit Zalavadiya
        </Link>
      </section>
    </div>
  );
}
