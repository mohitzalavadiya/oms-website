import type { Metadata } from "next";
import "./globals.css";
import { getMarketingPublicationFlags } from "@/lib/publication";
import { MarketingHeader } from "@/components/marketing/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sellooms.in"),
  title: {
    default: "SelloOMS — Manage All E-commerce Orders From One Dashboard",
    template: "%s | SelloOMS",
  },
  description:
    "SelloOMS helps Indian multi-channel e-commerce sellers manage orders, inventory, picklists, shipments, returns, quality control, and settlement reconciliation from one dashboard.",
  openGraph: {
    siteName: "SelloOMS",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const publicationFlags = getMarketingPublicationFlags();

  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-screen flex-col bg-white font-sans text-[#0F172A]">
        <a
          href="#marketing-main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#4F46E5] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <MarketingHeader publicationFlags={publicationFlags} />
        <main id="marketing-main" className="flex-1">
          {children}
        </main>
        <MarketingFooter publicationFlags={publicationFlags} />
      </body>
    </html>
  );
}
