/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Plus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { localizedHref } from "@/lib/i18n/routes";
import { useLocale, useTexts } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils/cn";
import { createPortal } from "react-dom";
import { LanguageSwitcher } from "./language-switcher";

interface SiteLink {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

function MenuLink({ link, onClick }: { link: SiteLink; onClick?: () => void }) {
  const locale = useLocale();
  const props = link.external ? { target: "_blank", rel: "noreferrer" } : {};
  return (
    <Link
      href={localizedHref(link.href, locale)}
      onClick={onClick}
      {...props}
      className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-canvas focus-visible:bg-canvas focus-visible:outline-none"
    >
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1 text-sm font-medium text-ink">
          {link.label}
          {link.external && <ArrowUpRight className="h-3.5 w-3.5 text-muted" aria-hidden="true" />}
        </span>
        {link.description && <span className="mt-0.5 block text-[13px] leading-5 text-muted">{link.description}</span>}
      </span>
    </Link>
  );
}

function NavDropdown({ label, links }: { label: string; links: SiteLink[] }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const rootRef = useRef<HTMLDivElement>(null);

  function show() {
    window.clearTimeout(timer.current);
    setOpen(true);
  }
  function hideSoon() {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), 120);
  }

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onClick(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative" onMouseEnter={show} onMouseLeave={hideSoon}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "inline-flex h-9 items-center gap-1 rounded-full px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt",
          open ? "bg-ink/[0.06] text-ink" : "text-ink/75 hover:text-ink",
        )}
      >
        {label}
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>

      {open && (
        <div className="absolute left-1/2 top-full z-50 w-[300px] -translate-x-1/2 pt-2">
          <div className="animate-fade-up rounded-2xl border border-line bg-surface p-1.5 shadow-panel">
            {links.map((link) => (
              <MenuLink key={link.label} link={link} onClick={() => setOpen(false)} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function NavbarClient({ authenticated }: { authenticated: boolean }) {
  const pathname = usePathname();
  const t = useTexts();
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  // Which group is expanded in the mobile menu.
  const [section, setSection] = useState<number | null>(0);

  const menus = t.nav.menus;

  useEffect(() => {
    setMounted(true);
  }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Close the mobile menu whenever the route changes.
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);


  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-[9999] isolate w-full transition-[background-color,border-color,backdrop-filter] duration-200",
          scrolled || open
            ? "border-b border-line bg-canvas/95 backdrop-blur-xl"
            : "border-b border-transparent bg-canvas/80",
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          <Logo href={localizedHref("/", locale)} onClick={() => setOpen(false)} />

          {/* Desktop navigation */}
          <nav
            aria-label={t.nav.mainLabel}
            className="hidden items-center gap-0.5 md:flex"
          >
            {menus.map((menu) => (
              <NavDropdown
                key={menu.label}
                label={menu.label}
                links={menu.links}
              />
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2 md:flex">
            <LanguageSwitcher />
            {authenticated ? (
              <Button asChild variant="dark" size="sm" className="rounded-full px-4">
                <Link href="https://github.com/polityra">{t.nav.github}</Link>
              </Button>
            ) : (
              <>
                <Button
                  asChild
                  variant="dark"
                  size="sm"
                  className="rounded-full px-4"
                >
                  <Link href="https://github.com/polityra">{t.nav.getStarted}</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="group relative z-20 -mr-2 inline-flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt md:hidden"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? (
              <X className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <span aria-hidden="true" className="flex w-[18px] flex-col items-end gap-[5px]">
                <span className="h-[1.5px] w-full rounded-full bg-current" />
                <span className="h-[1.5px] w-3 rounded-full bg-current transition-[width] group-hover:w-full" />
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Mobile menu rendered outside navbar stacking context */}
      {mounted &&
        createPortal(
          <div
            id="mobile-navigation"
            aria-hidden={!open}
            className={cn(
              "fixed inset-x-0 bottom-0 top-16 z-[10000] overflow-y-auto overscroll-contain bg-canvas",
              "transition-[opacity,visibility,transform] duration-200 motion-reduce:transition-none md:hidden",
              open
                ? "visible translate-y-0 opacity-100"
                : "invisible pointer-events-none -translate-y-2 opacity-0",
            )}
          >
            <div className="mx-auto flex min-h-full max-w-xl flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8">
              <div className="flex items-center justify-between border-b border-line py-3">
                <span className="text-sm text-muted">{t.nav.languageLabel}</span>
                <LanguageSwitcher />
              </div>

              <nav aria-label={t.nav.mobileLabel}>
                {menus.map((menu, i) => {
                  const expanded = section === i;

                  return (
                    <section key={menu.label} className="border-b border-line">
                      <h2>
                        <button
                          type="button"
                          aria-expanded={expanded}
                          aria-controls={`mobile-section-${i}`}
                          onClick={() => setSection(expanded ? null : i)}
                          className="flex w-full items-center justify-between py-5 text-left text-2xl font-semibold tracking-tight text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                        >
                          {menu.label}
                          <Plus
                            className={cn("size-5 text-muted transition-transform", expanded && "rotate-45")}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </button>
                      </h2>

                      <ul id={`mobile-section-${i}`} hidden={!expanded} className="pb-4">
                        {menu.links.map((link) => {
                          const href = localizedHref(link.href, locale);
                          const active = pathname === href;

                          return (
                            <li key={link.label}>
                              <Link
                                href={href}
                                onClick={() => setOpen(false)}
                                aria-current={active ? "page" : undefined}
                                className="block py-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt"
                              >
                                <span className={cn("block text-base font-medium", active ? "text-cobalt-700" : "text-ink")}>
                                  {link.label}
                                </span>
                                {link.description && (
                                  <span className="block text-sm leading-5 text-muted">
                                    {link.description}
                                  </span>
                                )}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </section>
                  );
                })}
              </nav>

              <div className="mt-auto pt-8">
                <Button asChild variant="dark" size="lg" className="h-12 w-full rounded-full">
                  <Link href="https://github.com/polityra" onClick={() => setOpen(false)}>
                    {authenticated ? t.nav.github : t.nav.getStarted}
                    <ArrowUpRight className="ml-2 size-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );

}