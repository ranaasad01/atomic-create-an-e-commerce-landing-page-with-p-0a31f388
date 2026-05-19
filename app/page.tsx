export const dynamic = "force-dynamic";
import Hero from "@/components/hero";
import DealsBanner from "@/components/deals-banner";
import ProductSection from "@/components/product-section";
import Footer from "@/components/footer";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <DealsBanner />
      <ProductSection />
      <Footer />
    </main>
  );
}
