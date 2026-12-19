"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

interface NavbarProps {
  locale: Locale;
  shortName: string;
  cvUrl: string;
  navDict: Dictionary["nav"];
}

export function Navbar({ locale, shortName, cvUrl, navDict }: NavbarProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = React.useRef(false);

  const targetLocale: Locale = locale === "es" ? "en" : "es";
  const switchedLocalePath = React.useMemo(() => {
    if (!pathname) return `/${targetLocale}`;
    const segments = pathname.split("/");
    if (segments[1] === "es" || segments[1] === "en") {
      segments[1] = targetLocale;
      return segments.join("/") || `/${targetLocale}`;
    }
    return `/${targetLocale}`;
  }, [pathname, targetLocale]);

  const navItems = [
    { href: `/${locale}`, label: navDict.home },
    { href: `/${locale}#experience`, label: navDict.experience },
    { href: `/${locale}#projects`, label: navDict.projects },
    { href: `/${locale}#contact`, label: navDict.contact },
  ];

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    setDrawerOpen(false);
  };

  const isOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-white/[0.06] bg-[#0b0b0d]/80 font-nav backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
          <Link
            href={`/${locale}`}
            aria-label={shortName}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0d0d10] transition-colors hover:border-accent/50"
          >
            <BrandLogo className="h-7 w-7" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {navDict.cv}
            </a>
            <Link
              href={switchedLocalePath}
              aria-label={navDict.switchLocaleLabel}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs font-medium text-muted-foreground transition-colors hover:border-white/25 hover:text-foreground"
            >
              {targetLocale.toUpperCase()}
            </Link>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <Link
              href={switchedLocalePath}
              aria-label={navDict.switchLocaleLabel}
              className="inline-flex h-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] px-2.5 font-mono text-xs font-medium text-muted-foreground"
            >
              {targetLocale.toUpperCase()}
            </Link>
            <button
              type="button"
              onClick={openDrawer}
              aria-label={navDict.openMenu}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-dialog"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-foreground cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        id="mobile-nav-dialog"
        ref={dialogRef}
        aria-labelledby="mobile-nav-title"
        onClose={() => setDrawerOpen(false)}
        onPointerDown={(e) => {
          pressedOutsideRef.current = isOutsideDialog(e);
        }}
        onPointerUp={(e) => {
          if (pressedOutsideRef.current && isOutsideDialog(e)) {
            closeDrawer();
          }
          pressedOutsideRef.current = false;
        }}
        className="m-auto mr-0 h-dvh max-h-dvh w-[min(82vw,19rem)] max-w-none border-l border-white/10 bg-[#0d0d10] p-6 font-nav text-foreground shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-xs"
      >
        <div className="flex h-full flex-col justify-between">
          <div>
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <h2
                id="mobile-nav-title"
                className="text-sm font-semibold tracking-tight"
              >
                {shortName}
              </h2>
              <button
                type="button"
                onClick={closeDrawer}
                autoFocus
                aria-label={navDict.closeMenu}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-foreground cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeDrawer}
                  className="rounded-xl px-3.5 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-white/[0.05] hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeDrawer}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 text-sm font-medium text-foreground"
          >
            <FileText className="h-4 w-4 text-accent" />
            <span>{navDict.cv}</span>
          </a>
        </div>
      </dialog>
    </>
  );
}
