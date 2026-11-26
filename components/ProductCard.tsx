import { formatPrice, type Product } from "@/lib/data";
import Art from "./Art";

const badgeStyle: Record<string, string> = {
  NEW: "bg-[#232323] text-white",
  SALE: "bg-[#c0392b] text-white",
  "SOLD OUT": "bg-[#8c8c8c] text-white",
};

export default function ProductCard({ p, vial = false }: { p: Product; vial?: boolean }) {
  const soldOut = p.badges?.includes("SOLD OUT");
  return (
    <article className="group flex w-[46%] shrink-0 snap-start flex-col sm:w-[31%] lg:w-[calc((100%-5*16px)/6)]">
      <a href="#" className="relative block aspect-[3/4] overflow-hidden">
        <Art hue={p.hue} variant={vial ? "vial" : "scene"} className="transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {p.badges?.map((b) => (
            <span key={b} className={`px-1.5 py-0.5 text-[9px] font-bold tracking-wide ${badgeStyle[b]}`}>{b}</span>
          ))}
        </div>
      </a>
      <p className="mt-2.5 text-[10px] uppercase tracking-wide text-muted">{p.brand}</p>
      <h3 className="mt-0.5 line-clamp-2 min-h-[34px] text-[12.5px] font-semibold leading-[17px]">
        <a href="#" className="hover:underline">{p.name}</a>
      </h3>
      <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2 text-[12.5px]">
        <span className={p.compareAt ? "font-bold text-[#c0392b]" : "font-bold"}>{formatPrice(p.price)}</span>
        {p.compareAt && <s className="text-[11px] text-muted">{formatPrice(p.compareAt)}</s>}
      </p>
      <button
        disabled={soldOut}
        className="mt-3 w-full bg-[#111] py-2.5 text-[10.5px] font-bold tracking-[0.08em] text-white transition hover:bg-gold disabled:bg-[#9a9a9a]"
      >
        {soldOut ? "SOLD OUT" : p.cta}
      </button>
    </article>
  );
}
