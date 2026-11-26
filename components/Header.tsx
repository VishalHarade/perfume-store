"use client";

import { useState } from "react";
import { announcements, BRAND_NAME, navRows } from "@/lib/data";
import { BagIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from "./Icons";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#" className={`font-display text-[17px] font-bold tracking-[0.1em] lg:text-[22px] lg:tracking-[0.12em] text-gold ${className}`}>
      {BRAND_NAME}
    </a>
  );
}

function AnnouncementBar() {
  const items = [...announcements, ...announcements, ...announcements];
  return (
    <div className="overflow-hidden bg-[#232323] py-1.5 text-[11px] font-semibold text-white">
      <div className="animate-marquee flex w-max whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="flex">
            {items.map((t, i) => (
              <span key={`${k}-${i}`} className="px-1">
                {t}
                <span className="pl-1 text-yellow-400">⚡</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function CountBadge() {
  return (
    <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-white">
      0
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="mx-auto flex h-[60px] max-w-[1440px] items-center justify-between px-4 lg:h-[72px] lg:px-8">
          <button className="lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
            <MenuIcon />
          </button>

          <Logo className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0" />

          <nav className="hidden flex-col items-center gap-1.5 lg:flex">
            {navRows.map((row, i) => (
              <ul key={i} className="flex gap-5">
                {row.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-[11.5px] font-medium uppercase tracking-wide hover:text-gold">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </nav>

          <div className="flex items-center gap-3 lg:gap-5">
            <button aria-label="Search"><SearchIcon /></button>
            <button aria-label="Account"><UserIcon /></button>
            <button aria-label="Wishlist" className="hidden lg:block"><HeartIcon /></button>
            <button aria-label="Cart" className="relative"><BagIcon /><CountBadge /></button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${open ? "" : "pointer-events-none"}`}>
        <div className={`absolute inset-0 bg-black/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} onClick={() => setOpen(false)} />
        <aside className={`absolute left-0 top-0 h-full w-[300px] bg-white p-6 transition-transform ${open ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="mb-6 flex items-center justify-between">
            <Logo />
            <button aria-label="Close menu" className="text-2xl leading-none" onClick={() => setOpen(false)}>×</button>
          </div>
          <ul className="space-y-4">
            {navRows.flat().map((l) => (
              <li key={l} className="border-b border-line pb-3 text-[13px] font-semibold uppercase tracking-wide">
                <a href="#">{l}</a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
