"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { navItems, siteConfig } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const menu = document.querySelector("[data-mobile-menu]");
    if (!menu) return;
    document.body.style.overflow = open ? "hidden" : "";
    gsap.to(menu, {
      autoAlpha: open ? 1 : 0,
      y: open ? 0 : -8,
      duration: 0.3,
      ease: "power2.out",
      pointerEvents: open ? "auto" : "none",
    });
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all ${
        scrolled
          ? "border-black/10 bg-[color:var(--paper)]/95 backdrop-blur"
          : "border-transparent bg-[color:var(--paper)]/80"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 md:h-20 md:px-8">
        <Link href="/" className="font-serif text-lg tracking-[0.08em] md:text-xl">
          自然とお肉 <span className="text-[var(--green-700)]">green</span>
        </Link>

        <nav className="hidden items-center gap-8 md:ml-14 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm hover:text-[var(--green-700)]">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href={`tel:${siteConfig.phone}`} className="btn btn-outline">
            お電話
          </a>
          <a href={siteConfig.reservationUrl} target="_blank" rel="noreferrer" className="btn btn-solid">
            ご予約はこちら
          </a>
        </div>

        <button
          aria-label="メニューを開く"
          aria-expanded={open}
          aria-controls="mobile-nav-panel"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/15 md:hidden"
        >
          <span className="sr-only">メニュー</span>
          <div className="space-y-1.5">
            <span className={`hamburger-line ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`hamburger-line ${open ? "opacity-0" : ""}`} />
            <span className={`hamburger-line ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      <div
        id="mobile-nav-panel"
        data-mobile-menu
        className="pointer-events-none absolute inset-x-0 top-full border-b border-black/10 bg-[color:var(--paper)] px-4 py-5 opacity-0 md:hidden"
      >
        <div className="flex flex-col gap-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-3 text-sm hover:bg-black/5"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
