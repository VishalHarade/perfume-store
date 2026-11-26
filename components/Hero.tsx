"use client";

import { useEffect, useState } from "react";
import { BRAND_NAME, heroSlides, trust } from "@/lib/data";
import { TrustIcon } from "./Icons";

function HeroArt({ hue }: { hue: number }) {
  const heights = [150, 120, 175, 210, 165, 130, 190];
  return (
    <div
      className="absolute inset-0"
      style={{ background: `radial-gradient(90% 120% at 50% 0%, hsl(${hue} 22% 30%), hsl(${hue} 18% 7%) 75%)` }}
    >
      {/* plinths + bottles */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-3 px-6 sm:gap-6">
        {heights.map((h, i) => {
          const bh = h * 0.55;
          return (
            <div key={i} className="flex flex-col items-center" style={{ width: "11%" }}>
              <div className="mb-0.5 h-[6%] w-[38%] rounded-t-sm" style={{ background: i % 2 ? "#c9a24a" : "#1a1a1a", aspectRatio: "1/0.6" }} />
              <div
                className="w-[70%] rounded-md border border-white/20"
                style={{
                  height: `${bh}px`,
                  background: `linear-gradient(90deg, hsl(${(hue + i * 40) % 360} 55% 35%), hsl(${(hue + i * 40) % 360} 40% 65%) 50%, hsl(${(hue + i * 40) % 360} 55% 30%))`,
                  boxShadow: "0 10px 30px rgba(0,0,0,.5)",
                }}
              />
              <div className="w-full bg-gradient-to-b from-[#2b2b2b] to-[#111]" style={{ height: `${h * 0.45}px` }} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % heroSlides.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section>
      <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/7]">
        {heroSlides.map((s, k) => (
          <div key={k} className={`absolute inset-0 transition-opacity duration-700 ${k === i ? "opacity-100" : "opacity-0"}`} aria-hidden={k !== i}>
            <HeroArt hue={s.hue} />
            <div className="absolute inset-x-0 top-[8%] text-center text-[#e9d6a8]">
              <h2 className="font-display text-[22px] font-normal tracking-[0.04em] sm:text-[38px] lg:text-[46px]" style={{ fontFamily: "Georgia, serif" }}>
                {s.title}
              </h2>
              <p className="mt-1 text-[12px] tracking-[0.18em] sm:text-[16px]" style={{ fontFamily: "Georgia, serif" }}>
                {s.subtitle}
              </p>
            </div>
            <span className="absolute right-6 top-6 hidden text-[13px] font-bold tracking-[0.12em] text-[#e9d6a8] sm:block">{BRAND_NAME}</span>
            <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/50 bg-black/40 px-4 py-1.5 text-[11px] text-white backdrop-blur sm:px-6 sm:py-2 sm:text-[14px]">
              {s.pill}
            </div>
            <a href="#" className="absolute bottom-[8%] right-6 hidden rounded-sm bg-[#d9b46a] px-5 py-2 text-[12px] font-bold tracking-wide text-black shadow sm:block">
              SHOP NOW
            </a>
          </div>
        ))}

        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
          {heroSlides.map((_, k) => (
            <button
              key={k}
              aria-label={`Slide ${k + 1}`}
              onClick={() => setI(k)}
              className={`h-2 w-2 rounded-full transition ${k === i ? "bg-white" : "bg-white/40"}`}
            />
          ))}
        </div>
      </div>

      <div className="border-b border-line bg-[#faf7f2]">
        <ul className="mx-auto grid max-w-[1440px] grid-cols-2 gap-y-4 px-4 py-4 lg:grid-cols-4 lg:px-8">
          {trust.map((t) => (
            <li key={t.title} className="flex items-center justify-center gap-3 lg:justify-center">
              <TrustIcon name={t.icon} className="h-7 w-7 shrink-0 text-ink" />
              <div>
                <p className="text-[11px] font-bold tracking-wide sm:text-[12px]">{t.title}</p>
                <p className="text-[10px] text-muted sm:text-[11px]">{t.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
