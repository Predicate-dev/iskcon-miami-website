"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { navLinks, photoHeroRoutes, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // `trailingSlash` is on for the static export, so routes arrive as "/deities/".
  const route = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;

  // Photo-hero pages open on a full-bleed image that the header sits over, so the
  // bar needs light type until the page scrolls and gains its own background.
  const overHero = photoHeroRoutes.has(route) && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled || open ? "border-b border-plum/[0.08] bg-cream-100/85 backdrop-blur-xl" : "border-b border-transparent"
      )}
    >
      {/* Darkens the top of bright hero photos so the light type stays legible. */}
      <div
        aria-hidden="true"
        className={clsx(
          "pointer-events-none absolute inset-x-0 top-0 h-[calc(var(--header-h)*1.6)] bg-gradient-to-b from-plum-900/60 via-plum-900/25 to-transparent transition-opacity duration-300",
          overHero ? "opacity-100" : "opacity-0"
        )}
      />

      <div className="relative mx-auto flex h-[var(--header-h)] max-w-7xl items-center justify-between gap-6 px-5">
        <Link href="/" className="group flex items-center gap-3">
          <span
            className={clsx(
              "flex h-10 w-10 items-center justify-center rounded-full transition group-hover:bg-saffron-500",
              overHero ? "bg-white/15 text-cream-100 backdrop-blur" : "bg-plum-800 text-cream-100"
            )}
          >
            <LotusMark />
          </span>
          <span className="flex flex-col leading-none">
            <span className={clsx("font-serif text-lg font-semibold", overHero ? "text-cream-100" : "text-plum-800")}>
              {site.name}
            </span>
            <span
              className={clsx(
                "mt-1 text-[11px] uppercase tracking-[0.2em]",
                overHero ? "text-cream-100/70" : "text-plum-500"
              )}
            >
              Coconut Grove
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = route === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "rounded-full px-4 py-2 text-sm transition",
                  active && "bg-plum-800 text-cream-100",
                  !active && overHero && "text-cream-100/85 hover:bg-white/15 hover:text-white",
                  !active && !overHero && "text-plum-600 hover:bg-white/70 hover:text-plum-800"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${site.phoneHref}`}
            className={clsx(
              "flex items-center gap-2 text-sm transition",
              overHero ? "text-cream-100/85 hover:text-white" : "text-plum-600 hover:text-plum-800"
            )}
          >
            <Phone className="h-4 w-4" />
            {site.phone}
          </a>
          <Link
            href="/visit"
            className={clsx(
              "btn",
              overHero
                ? "bg-cream-100 text-plum-800 hover:bg-saffron-400 hover:text-white"
                : "bg-plum-800 text-cream-100 hover:bg-saffron-500"
            )}
          >
            Plan a Visit
          </Link>
        </div>

        <button
          className={clsx(
            "rounded-full border p-2 transition lg:hidden",
            overHero ? "border-cream-100/30 text-cream-100" : "border-plum/15 text-plum-800"
          )}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-plum/[0.08] bg-cream-100 px-5 pb-6 lg:hidden">
          <div className="flex flex-col gap-1 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-3 text-plum-700 transition hover:bg-white"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="rounded-xl px-3 py-3 text-plum-700 transition hover:bg-white">
              Contact
            </Link>
          </div>
          <Link href="/visit" className="btn-primary mt-4 w-full">
            Plan a Visit
          </Link>
        </div>
      ) : null}
    </header>
  );
}

function LotusMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <path
        d="M12 4c1.6 2 2.4 3.9 2.4 5.8 0 1.4-.8 2.8-2.4 4.2-1.6-1.4-2.4-2.8-2.4-4.2C9.6 7.9 10.4 6 12 4Z"
        fill="currentColor"
      />
      <path
        d="M4.2 9.4c2.3.7 3.9 1.8 4.9 3.3.7 1.1.8 2.5.3 4.3-1.9-.6-3.2-1.5-4-2.8-.9-1.4-1.3-3-1.2-4.8Z"
        fill="currentColor"
        opacity=".75"
      />
      <path
        d="M19.8 9.4c.1 1.8-.3 3.4-1.2 4.8-.8 1.3-2.1 2.2-4 2.8-.5-1.8-.4-3.2.3-4.3 1-1.5 2.6-2.6 4.9-3.3Z"
        fill="currentColor"
        opacity=".75"
      />
      <path d="M5 17.5c2 1.6 4.3 2.4 7 2.4s5-.8 7-2.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
