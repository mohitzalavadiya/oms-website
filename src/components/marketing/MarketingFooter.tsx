import Link from "next/link";
import type { MarketingPublicationFlags } from "@/lib/publication";

interface MarketingFooterProps {
  publicationFlags: MarketingPublicationFlags;
}

export function MarketingFooter({ publicationFlags }: MarketingFooterProps) {
  const productLinks = [
    { href: "/", label: "Home" },
    ...(publicationFlags.publishProduct ? [{ href: "/product", label: "Product" }] : []),
    ...(publicationFlags.publishAmazonIntegration
      ? [{ href: "/amazon-integration", label: "Amazon Integration" }]
      : []),
    { href: "/pricing", label: "Pricing" },
    ...(publicationFlags.publishAbout ? [{ href: "/about", label: "About" }] : []),
  ];

  const legalAndSupportLinks = [
    { href: "/contact", label: "Contact" },
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ];

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm space-y-2">
            <div className="flex items-center gap-2 text-base font-bold text-[#0F172A]">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-[#4F46E5] text-xs font-bold text-white">
                S
              </span>
              <span>SelloOMS</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              Order Management System for independent Indian e-commerce sellers.
              Independently developed and operated by Mohit Zalavadiya.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-6">
            <nav aria-label="Product Navigation" className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Product
              </span>
              {productLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-slate-600 transition-colors hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <nav aria-label="Legal and Support Navigation" className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Support &amp; Legal
              </span>
              {legalAndSupportLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-slate-600 transition-colors hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="https://app.sellooms.in/login"
                className="text-sm font-medium text-[#4F46E5] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
              >
                Seller Login
              </a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
