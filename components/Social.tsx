import { reviews } from "@/lib/data";
import Art from "./Art";
import { SocialIcon, Star } from "./Icons";
import Rail from "./Rail";
import { Container } from "./Sections";

export function Instagram() {
  return (
    <section className="py-10 lg:py-12">
      <Container>
        <h2 className="mb-6 text-center font-display text-[20px] font-bold lg:text-[24px]">@ maisonaura</h2>
        <div className="grid grid-cols-3 gap-2 lg:grid-cols-5 lg:gap-3">
          {Array.from({ length: 10 }, (_, i) => (
            <a key={i} href="#" className={`group relative block aspect-square overflow-hidden rounded-md ${i >= 6 ? "hidden lg:block" : ""}`}>
              <Art hue={(i * 37 + 15) % 360} variant={i % 2 ? "bottle" : "vial"} dark={i % 3 === 0} />
              <span className="absolute right-2 top-2 rounded-full bg-white/90 p-1 text-ink">
                <SocialIcon name="ig" className="h-3 w-3" />
              </span>
            </a>
          ))}
        </div>
        <div className="mt-6 text-center">
          <a href="#" className="inline-block rounded-md bg-[#a8916b] px-6 py-2.5 text-[12px] font-semibold text-white hover:bg-[#8f7a57]">
            Visit Instagram
          </a>
        </div>
      </Container>
    </section>
  );
}

function Stars({ n, className }: { n: number; className?: string }) {
  return (
    <div className={`flex justify-center gap-0.5 ${className}`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} filled={i < n} className="h-[18px] w-[18px]" />
      ))}
    </div>
  );
}

export function Reviews() {
  const avg = (reviews.reduce((s, r) => s + r.stars, 0) / reviews.length).toFixed(2);
  return (
    <section className="bg-cream py-10 lg:py-14">
      <Container>
        <h2 className="text-center font-display text-[22px] font-medium lg:text-[28px]">Let customers speak for us</h2>
        <div className="mt-2 flex items-center justify-center gap-2 text-[12px]">
          <Stars n={4} className="text-ink [&_svg]:h-3.5 [&_svg]:w-3.5" />
          <span>{avg} from {reviews.length} reviews</span>
          <span className="flex items-center gap-1 text-[#2e7d32]">✔ Verified</span>
        </div>
        <div className="mx-auto mt-8 max-w-[1100px]">
          <Rail>
            {reviews.map((r) => (
              <article key={r.id} className="flex w-[70%] shrink-0 snap-start flex-col overflow-hidden rounded-md bg-white text-center shadow-sm sm:w-[40%] lg:w-[calc((100%-4*16px)/5)]">
                <div className="aspect-[4/3]"><Art hue={r.hue} variant="vial" dark /></div>
                <div className="flex flex-1 flex-col p-3">
                  <p className="line-clamp-3 min-h-[54px] text-[12.5px] leading-[18px]">{r.text}</p>
                  <Stars n={r.stars} className="mt-3 text-[#2e7d5b]" />
                  <p className="mt-2 text-[12px] font-bold">{r.author} <span className="text-[#2e7d32]">✔</span></p>
                  <p className="mt-1 truncate text-[10.5px] text-muted">{r.product}</p>
                </div>
              </article>
            ))}
          </Rail>
        </div>
      </Container>
    </section>
  );
}
