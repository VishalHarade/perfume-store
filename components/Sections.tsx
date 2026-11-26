import { brands, collections, combos, formatPrice, occasions, type Product } from "@/lib/data";
import Art from "./Art";
import ProductCard from "./ProductCard";
import Rail from "./Rail";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1440px] px-4 lg:px-8 ${className}`}>{children}</div>;
}

export function SectionHead({ title, sub, link = "VIEW ALL", upper = false }: { title: string; sub?: string; link?: string | null; upper?: boolean }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <h2 className={`font-display text-[20px] lg:text-[26px] ${upper ? "font-bold uppercase tracking-wide" : "font-medium"}`}>{title}</h2>
        {sub && <p className="mt-1 text-[12px] text-muted">{sub}</p>}
      </div>
      {link && (
        <a href="#" className="shrink-0 border-b border-ink pb-0.5 text-[11px] font-semibold tracking-[0.12em] text-muted hover:text-ink">
          {link}
        </a>
      )}
    </div>
  );
}

export function Collections() {
  return (
    <section className="py-8 lg:py-10">
      <Container>
        <h2 className="sr-only">Explore Our Collections</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {collections.map((c) => (
            <a key={c.title} href="#" className="group relative block aspect-[4/5] overflow-hidden rounded-sm">
              <Art hue={c.hue} variant="trio" dark className="transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-white lg:p-5">
                <h3 className="font-display text-[16px] font-bold lg:text-[24px]">{c.title}</h3>
                <p className="mt-1 hidden text-[12px] text-white/80 sm:block">{c.text}</p>
                <span className="mt-3 inline-block text-[10px] font-bold tracking-[0.15em] lg:text-[11px]">EXPLORE →</span>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ProductSection({
  title,
  sub,
  products,
  vial,
  tone = "white",
  upper,
}: {
  title: string;
  sub?: string;
  products: Product[];
  vial?: boolean;
  tone?: "white" | "cream";
  upper?: boolean;
}) {
  return (
    <section className={`py-10 lg:py-12 ${tone === "cream" ? "bg-cream" : ""}`}>
      <Container>
        <SectionHead title={title} sub={sub} upper={upper} />
        <Rail>
          {products.map((p) => (
            <ProductCard key={p.id} p={p} vial={vial} />
          ))}
        </Rail>
      </Container>
    </section>
  );
}

export function Combos() {
  return (
    <section className="bg-cream py-10 lg:py-12">
      <Container>
        <SectionHead title="MONEY SAVER COMBOS" link={null} upper />
        <div className="flex gap-3 lg:gap-4">
          {/* Feature tile */}
          <a href="#" className="relative hidden aspect-[3/4] w-[20%] shrink-0 overflow-hidden lg:block">
            <Art hue={20} variant="trio" dark />
            <span className="absolute left-4 top-4 font-display text-[22px] font-black tracking-wide text-[#e9d6a8]">DECANTS<br />COMBOS</span>
          </a>
          <Rail className="min-w-0 flex-1">
            {combos.map((c) => {
              const off = c.compareAt ? Math.round((1 - c.price / c.compareAt) * 100) : null;
              return (
                <article key={c.id} className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[calc((100%-4*16px)/5)]">
                  <a href="#" className="relative block aspect-[3/4] overflow-hidden bg-white">
                    <Art hue={c.hue} variant="trio" />
                    {off && <span className="absolute left-2 top-2 bg-[#232323] px-1.5 py-0.5 text-[10px] font-bold text-white">{off}%</span>}
                  </a>
                  <h3 className="mt-2.5 line-clamp-2 text-[12.5px] font-semibold leading-[17px]">{c.title}</h3>
                  <p className="mt-1.5 flex flex-wrap gap-x-2 text-[12.5px]">
                    <span className="font-bold">{formatPrice(c.price)}</span>
                    {c.compareAt && <s className="text-[11px] text-muted">{formatPrice(c.compareAt)}</s>}
                  </p>
                </article>
              );
            })}
          </Rail>
        </div>
        <a href="#" className="mt-4 inline-block text-[12px] text-muted hover:text-ink">View All →</a>
      </Container>
    </section>
  );
}

export function Brands() {
  return (
    <section className="py-10 lg:py-12">
      <Container>
        <SectionHead title="SHOP BY BRANDS" sub="Iconic fragrance houses. Timeless creations." link={null} upper />
        <Rail arrows="below">
          {brands.map((b) => (
            <a key={b.name} href="#" className="relative block aspect-square w-[44%] shrink-0 snap-start overflow-hidden rounded-md sm:w-[30%] lg:w-[calc((100%-4*16px)/5)]">
              <Art hue={b.hue} variant="bottle" dark />
              <span className="absolute inset-x-0 top-4 text-center font-display text-[14px] font-bold tracking-[0.15em] text-white lg:text-[18px]">
                {b.name}
              </span>
            </a>
          ))}
        </Rail>
      </Container>
    </section>
  );
}

export function Occasions() {
  return (
    <section className="bg-cream py-10 lg:py-12">
      <Container>
        <SectionHead title="Shop by Occasion" sub="Find the right scent for every moment." link={null} />
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {occasions.map((o) => (
            <a key={o.title} href="#" className="group relative block aspect-[4/3] overflow-hidden">
              <Art hue={o.hue} variant="scene" dark className="transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white lg:bottom-4 lg:left-4">
                <h3 className="font-display text-[14px] font-bold lg:text-[18px]">{o.title}</h3>
                <span className="text-[10px] font-bold tracking-[0.15em]">SHOP NOW →</span>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
