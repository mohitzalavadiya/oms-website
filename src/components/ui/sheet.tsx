"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { getFocusTrapTarget } from "@/components/ui/sheet-focus";

interface SheetContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contentId: string;
  titleId: string;
}

const SheetContext = React.createContext<SheetContextValue | null>(null);

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "textarea:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

const emptySubscribe = () => () => {};

function useIsClient() {
  return React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

export function Sheet({
  open,
  onOpenChange,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}) {
  const contentId = React.useId();
  const titleId = React.useId();

  return (
    <SheetContext.Provider value={{ open, onOpenChange, contentId, titleId }}>
      {children}
    </SheetContext.Provider>
  );
}

export function SheetTrigger({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const ctx = React.useContext(SheetContext);
  if (!ctx) return null;

  return (
    <button
      type="button"
      aria-expanded={ctx.open}
      aria-controls={ctx.contentId}
      onClick={() => ctx.onOpenChange(!ctx.open)}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}

export function SheetContent({
  side = "right",
  className,
  children,
}: {
  side?: "left" | "right";
  className?: string;
  children: React.ReactNode;
}) {
  const ctx = React.useContext(SheetContext);
  const isClient = useIsClient();
  const dialogRef = React.useRef<HTMLDivElement | null>(null);
  const closeButtonRef = React.useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = React.useRef(false);

  React.useEffect(() => {
    if (!ctx) return;

    if (ctx.open) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      if (closeButtonRef.current) {
        closeButtonRef.current.focus();
      } else {
        dialogRef.current?.focus();
      }

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          ctx.onOpenChange(false);
          return;
        }

        if (e.key === "Tab" && dialogRef.current) {
          const focusables = Array.from(
            dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
          ).filter((el) => el.offsetParent !== null || el === document.activeElement);

          const activeEl =
            document.activeElement instanceof HTMLElement ? document.activeElement : null;
          const target = getFocusTrapTarget(
            focusables,
            activeEl,
            e.shiftKey,
            dialogRef.current,
          );
          if (target) {
            e.preventDefault();
            target.focus();
          }
        }
      };

      document.addEventListener("keydown", handleKeyDown);

      return () => {
        document.body.style.overflow = previousOverflow;
        document.removeEventListener("keydown", handleKeyDown);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const trigger = document.querySelector<HTMLButtonElement>(
        `[aria-controls="${ctx.contentId}"]`,
      );
      trigger?.focus();
    }
  }, [ctx]);

  if (!ctx?.open || !isClient) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex">
      <div
        className="fixed inset-0 bg-slate-900/50"
        aria-hidden="true"
        onClick={() => ctx.onOpenChange(false)}
      />
      <div
        ref={dialogRef}
        id={ctx.contentId}
        role="dialog"
        aria-modal="true"
        aria-labelledby={ctx.titleId}
        tabIndex={-1}
        className={cn(
          "relative z-50 flex h-dvh w-72 max-w-[85vw] flex-col overflow-y-auto bg-white p-6 shadow-2xl focus:outline-none",
          side === "right" ? "ml-auto" : "mr-auto",
          className,
        )}
      >
        <button
          ref={closeButtonRef}
          type="button"
          aria-label="Close navigation menu"
          onClick={() => ctx.onOpenChange(false)}
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
        >
          <X className="h-5 w-5" />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}

export function SheetHeader({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("flex flex-col space-y-1.5 pr-10", className)}>{children}</div>;
}

export function SheetTitle({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ctx = React.useContext(SheetContext);
  return (
    <h2 id={ctx?.titleId} className={cn("text-lg font-semibold text-[#0F172A]", className)}>
      {children}
    </h2>
  );
}
