
"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-4 top-4 z-50 mx-auto max-w-6xl">
      <div className="group relative rounded-full border border-white/10 bg-[#0B0B0D]/55 shadow-[0_8px_32px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl transition-all duration-500 hover:border-white/20 hover:bg-[#0B0B0D]/70">
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute -right-10 -top-16 h-32 w-48 rounded-full bg-[#E63946]/10 blur-[50px]" />
        </div>

        <div className="relative flex h-[68px] items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="text-xl font-black tracking-tight text-[#F5F5F0] transition-colors hover:text-[#E63946]"
          >
            BM<span className="text-[#E63946]">.</span>
          </Link>

          <nav className="hidden items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F5F5F0]/70 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group/link relative py-2 transition-colors duration-300 hover:text-[#F5F5F0]"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 h-px w-0 bg-[#E63946] transition-all duration-300 group-hover/link:w-full" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="group/talk inline-flex items-center gap-2 rounded-full bg-[#F5F5F0] px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.14em] text-[#0B0B0D] transition-all duration-300 hover:bg-[#E63946] hover:text-white sm:px-5"
            >
              Let&apos;s Talk
              <span className="transition-transform duration-300 group-hover/talk:translate-x-0.5 group-hover/talk:-translate-y-0.5">
                ↗
              </span>
            </Link>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#F5F5F0] transition hover:bg-white/10 md:hidden"
            >
              <span className="flex flex-col gap-[5px]">
                <span
                  className={`h-px w-4 bg-current transition-all duration-300 ${
                    open ? "translate-y-[3px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`h-px w-4 bg-current transition-all duration-300 ${
                    open ? "-translate-y-[3px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        <div
          className={`grid transition-all duration-300 md:hidden ${
            open
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <nav className="flex flex-col gap-1 border-t border-white/10 px-5 py-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-white/70 transition hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
