import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

// Mirror of src/components/ui/sheet-focus.ts for Node test runner without TS loader
function getFocusTrapTarget(focusables, activeElement, shiftKey, fallbackContainer) {
  if (focusables.length === 0) {
    return fallbackContainer;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const isInside = activeElement !== null && focusables.includes(activeElement);

  if (shiftKey) {
    if (!isInside || activeElement === first) {
      return last;
    }
    return null;
  }
  if (!isInside || activeElement === last) {
    return first;
  }
  return null;
}

test("focus trap wraps Tab from last element to first element", () => {
  const els = ["closeBtn", "homeLink", "loginBtn"];
  assert.equal(getFocusTrapTarget(els, "loginBtn", false, "dialog"), "closeBtn");
});

test("focus trap wraps Shift+Tab from first element to last element", () => {
  const els = ["closeBtn", "homeLink", "loginBtn"];
  assert.equal(getFocusTrapTarget(els, "closeBtn", true, "dialog"), "loginBtn");
});

test("focus trap allows normal Tab/Shift+Tab for middle elements", () => {
  const els = ["closeBtn", "homeLink", "loginBtn"];
  assert.equal(getFocusTrapTarget(els, "homeLink", false, "dialog"), null);
  assert.equal(getFocusTrapTarget(els, "homeLink", true, "dialog"), null);
});

test("focus trap contains focus when activeElement is outside dialog", () => {
  const els = ["closeBtn", "homeLink", "loginBtn"];
  assert.equal(getFocusTrapTarget(els, "outsideBtn", false, "dialog"), "closeBtn");
  assert.equal(getFocusTrapTarget(els, "outsideBtn", true, "dialog"), "loginBtn");
});

test("focus trap falls back to dialog container when no focusable elements exist", () => {
  assert.equal(getFocusTrapTarget([], null, false, "dialog"), "dialog");
  assert.equal(getFocusTrapTarget([], "outsideBtn", true, "dialog"), "dialog");
});

test("SheetContent implements accessible dialog naming, Escape, focus restore, and cleanup", () => {
  const sheetSrc = fs.readFileSync(
    path.resolve(process.cwd(), "src/components/ui/sheet.tsx"),
    "utf8",
  );
  assert.match(sheetSrc, /role="dialog"/);
  assert.match(sheetSrc, /aria-modal="true"/);
  assert.match(sheetSrc, /aria-labelledby=\{ctx\.titleId\}/);
  assert.match(sheetSrc, /id=\{ctx\?\.titleId\}/);
  assert.match(sheetSrc, /e\.key === "Escape"/);
  assert.match(sheetSrc, /e\.key === "Tab"/);
  assert.match(sheetSrc, /getFocusTrapTarget/);
  assert.match(sheetSrc, /document\.body\.style\.overflow = previousOverflow/);
  assert.match(sheetSrc, /document\.removeEventListener\("keydown", handleKeyDown\)/);
  assert.match(sheetSrc, /`\[aria-controls="\$\{ctx\.contentId\}"\]`/);
});

test("/product page defines route-specific Open Graph metadata", () => {
  const productSrc = fs.readFileSync(
    path.resolve(process.cwd(), "src/app/product/page.tsx"),
    "utf8",
  );
  assert.match(productSrc, /openGraph:\s*\{/);
  assert.match(productSrc, /title:\s*"Product — SelloOMS"/);
  assert.match(productSrc, /url:\s*"https:\/\/www\.sellooms\.in\/product"/);
  assert.match(productSrc, /siteName:\s*"SelloOMS"/);
  assert.match(productSrc, /type:\s*"website"/);
});

test("/about page defines route-specific Open Graph metadata", () => {
  const aboutSrc = fs.readFileSync(
    path.resolve(process.cwd(), "src/app/about/page.tsx"),
    "utf8",
  );
  assert.match(aboutSrc, /openGraph:\s*\{/);
  assert.match(aboutSrc, /title:\s*"About — SelloOMS"/);
  assert.match(aboutSrc, /url:\s*"https:\/\/www\.sellooms\.in\/about"/);
  assert.match(aboutSrc, /siteName:\s*"SelloOMS"/);
  assert.match(aboutSrc, /type:\s*"website"/);
});
