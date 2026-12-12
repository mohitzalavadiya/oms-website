import type { Metadata } from "next";
import Link from "next/link";
import { Mail, User } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact SelloOMS developer and operator Mohit Zalavadiya for product questions, support, or privacy inquiries.",
  alternates: {
    canonical: "https://www.sellooms.in/contact",
  },
  openGraph: {
    title: "Contact — SelloOMS",
    description:
      "Direct contact and support details for SelloOMS, operated by Mohit Zalavadiya.",
    url: "https://www.sellooms.in/contact",
    siteName: "SelloOMS",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <section className="space-y-4">
        <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#4F46E5]">
          Contact &amp; Support
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
          SelloOMS Contact &amp; Support
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          For product questions, Amazon integration inquiries, or privacy and data requests,
          please reach out directly by email.
        </p>
      </section>

      <section className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-[#4F46E5]">
            <User className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-[#0F172A]">
            Developer &amp; Operator
          </h2>
          <p className="mt-1 text-sm text-slate-700">Mohit Zalavadiya</p>
          <p className="mt-1 text-xs text-slate-500">
            Independent individual developer of SelloOMS
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-[#4F46E5]">
            <Mail className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-[#0F172A]">
            Direct Email
          </h2>
          <p className="mt-1 break-all text-sm">
            <a
              href="mailto:mhzalavadiya1504@gmail.com"
              className="font-medium text-[#4F46E5] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
            >
              mhzalavadiya1504@gmail.com
            </a>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Direct support and privacy contact
          </p>
        </div>
      </section>

      <section className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
        <p>
          Please review our{" "}
          <Link href="/privacy-policy" className="font-medium text-[#4F46E5] hover:underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms" className="font-medium text-[#4F46E5] hover:underline">
            Terms of Service
          </Link>{" "}
          for information on how SelloOMS handles seller and marketplace data.
        </p>
      </section>
    </div>
  );
}
