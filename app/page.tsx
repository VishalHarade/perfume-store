import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { Brands, Collections, Combos, Occasions, ProductSection } from "@/components/Sections";
import { Instagram, Reviews } from "@/components/Social";
import { bestsellers, designer, justAdded, miniatures } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Collections />
        <ProductSection title="JUST ADDED" sub="Fresh fragrances. New discoveries." products={justAdded} tone="cream" upper />
        <Combos />
        <ProductSection title="Miniatures & Vials" sub="Experience more. Carry less." products={miniatures} vial />
        <Brands />
        <Occasions />
        <ProductSection title="Bestseller" products={bestsellers} />
        <ProductSection title="Designer/Niche Collection" products={designer} tone="cream" />
        <Instagram />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}
