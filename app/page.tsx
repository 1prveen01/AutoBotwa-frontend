import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Footer } from "@/components/footer";
import { Pricing } from "@/components/pricing";
import { LogoCloud } from "@/components/logoCloud";
import { Features } from "@/components/features";
import { Testimonials } from "@/components/testimonials";

export default function HomePage() {
  return (
    <>
      <Header />

      <Hero />

      <section id="logo-cloud">
        <LogoCloud/>
      </section>

      <section id="features">
        <Features />
      </section>

      <section id="testimonials">
        <Testimonials />
      </section>

      <section id="pricing">
        <Pricing />
      </section>

      <Footer />
    </>
  );
}