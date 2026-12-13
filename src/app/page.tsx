import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Pricing } from "@/components/Pricing";
import { QuoteForm } from "@/components/QuoteForm";
import { ServiceArea } from "@/components/ServiceArea";
import { Services } from "@/components/Services";
import { StickyActions } from "@/components/StickyActions";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Pricing />
        <Services />
        <About />
        <ServiceArea />
        <QuoteForm />
      </main>
      <Footer />
      <StickyActions />
    </>
  );
}
