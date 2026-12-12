"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import type { MarketingPublicationFlags } from "@/lib/publication";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface MarketingHeaderProps {
  publicationFlags: MarketingPublicationFlags;
}

export function MarketingHeader({ publicationFlags }: MarketingHeaderProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    ...(publicationFlags.publishProduct ? [{ href: "/product", label: "Product" }] : []),
    ...(publicationFlags.publishAmazonIntegration
      ? [{ href: "/amazon-integration", label: "Amazon Integration" }]
      : []),
    { href: "/pricing", label: "Pricing" },
    ...(publicationFlags.publishAbout ? [{ href: "/about", label: "About" }] : []),
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F46E5] text-sm font-bold text-white">
            S
          </span>
          <span>SelloOMS</span>
        </Link>

        <nav aria-label="Primary Marketing Navigation" className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]",
                  isActive ? "text-[#4F46E5]" : "text-slate-700",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button
            asChild
            className="bg-[#4F46E5] text-white hover:bg-[#4338CA] focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            <a href="https://app.sellooms.in/login">Seller Login</a>
          </Button>
        </div>

        <div className="md:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-white">
              <SheetHeader>
                <SheetTitle className="text-left text-[#0F172A]">SelloOMS</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile Marketing Navigation" className="mt-6 flex flex-col gap-3">
                {navLinks.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-slate-50 hover:text-[#4F46E5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]",
                        isActive ? "bg-indigo-50 text-[#4F46E5]" : "text-slate-700",
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="mt-4 border-t border-slate-200 pt-4">
                  <Button asChild className="w-full bg-[#4F46E5] text-white hover:bg-[#4338CA]">
                    <a href="https://app.sellooms.in/login">Seller Login</a>
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
