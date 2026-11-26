"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "./Icons";

// Horizontal scroll-snap carousel with round prev/next buttons, like the reference rails.
export default function Rail({
  children,
  arrows = "sides",
  className = "",
}: {
  children: React.ReactNode;
  arrows?: "sides" | "below" | "none";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const btn = "flex h-8 w-8 items-center justify-center rounded-full border border-line bg-white shadow-sm hover:bg-cream";

  return (
    <div className={`relative ${className}`}>
      <div ref={ref} className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth lg:gap-4">
        {children}
      </div>
      {arrows === "sides" && (
        <>
          <button aria-label="Previous" onClick={() => scroll(-1)} className={`${btn} absolute -left-3 top-[35%] hidden lg:flex`}>
            <ChevronLeft />
          </button>
          <button aria-label="Next" onClick={() => scroll(1)} className={`${btn} absolute -right-3 top-[35%] hidden lg:flex`}>
            <ChevronRight />
          </button>
        </>
      )}
      {arrows === "below" && (
        <div className="mt-5 flex justify-center gap-2">
          <button aria-label="Previous" onClick={() => scroll(-1)} className={btn}><ChevronLeft /></button>
          <button aria-label="Next" onClick={() => scroll(1)} className={btn}><ChevronRight /></button>
        </div>
      )}
    </div>
  );
}
