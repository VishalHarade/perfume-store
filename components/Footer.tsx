"use client";

import { BRAND_NAME, footerCols } from "@/lib/data";
import { ArrowUp, BagIcon, GridIcon, HomeIcon, SearchIcon, SocialIcon, UserIcon } from "./Icons";

const payments = ["VISA", "MC", "AMEX", "RuPay", "UPI", "G Pay"];

export default function Footer() {
  return (
    <>
      <footer className="bg-[#1c1c1c] pb-20 pt-12 text-white/80 lg:pb-8">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.6fr] lg:px-8">
          {footerCols.map((c) => (
            <div key={c.title}>
              <h4 className="mb-3 text-[12px] font-bold tracking-[0.1em] text-white">{c.title}</h4>
              <ul className="space-y-2 text-[12px]">
                {c.links.map((l) => (
                  <li key={l}><a href="#" className="hover:text-white">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h4 className="mb-3 text-[12px] font-bold tracking-[0.1em] text-white">NEWSLETTER SIGN UP</h4>
            <p className="mb-4 text-[12px]">Sign up for exclusive updates, new arrivals & insider only discounts</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="enter your email address"
                className="min-w-0 flex-1 bg-white px-3 py-3 text-[12px] text-ink outline-none"
              />
              <button className="bg-white px-6 text-[12px] font-bold tracking-wide text-ink ring-1 ring-inset ring-white hover:bg-gold hover:text-white">
                SUBMIT
              </button>
            </form>
            <div className="mt-5 flex gap-2">
              {(["fb", "ig", "yt"] as const).map((s) => (
                <a key={s} href="#" className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink hover:bg-gold hover:text-white">
                  <SocialIcon name={s} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-[1200px] flex-col gap-4 border-t border-white/10 px-4 pt-6 text-[11px] lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div className="space-y-2">
            <p>Got Questions? Visit Our <a href="#" className="underline">FAQ PAGE</a></p>
            <p>Copyright © {new Date().getFullYear()} {BRAND_NAME}. All Rights Reserved.</p>
            <p className="uppercase">Unboxing video is mandatory for all shipping/product related claims.</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {payments.map((p) => (
              <li key={p} className="flex h-6 min-w-10 items-center justify-center rounded bg-white px-2 text-[9px] font-black text-[#1a1f71]">{p}</li>
            ))}
          </ul>
        </div>
      </footer>

      <button
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0 })}
        className="fixed bottom-20 right-3 z-30 flex h-8 w-8 items-center justify-center rounded-full border border-line bg-white shadow lg:bottom-6"
      >
        <ArrowUp />
      </button>

      {/* Mobile bottom navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-line bg-white py-1.5 text-[10px] lg:hidden">
        {[
          { label: "Home", Icon: HomeIcon },
          { label: "Search", Icon: SearchIcon },
          { label: "Collections", Icon: GridIcon },
          { label: "Account", Icon: UserIcon },
          { label: "Cart", Icon: BagIcon },
        ].map(({ label, Icon }) => (
          <a key={label} href="#" className="flex flex-col items-center gap-0.5">
            <Icon className="h-5 w-5" />
            {label}
          </a>
        ))}
      </nav>
    </>
  );
}
