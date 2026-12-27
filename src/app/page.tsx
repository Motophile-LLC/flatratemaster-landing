import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import InstallGuide from "@/components/InstallGuide";
import Pricing from "@/components/Pricing";
import PartnerSection from "@/components/PartnerSection";
import FaqSection from "@/components/FaqSection";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { buildHomeJsonLd } from "@/lib/seo-data";

export default function Home() {
  return (
    <>
      <JsonLd data={buildHomeJsonLd()} />
      <Header />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <Features />
        <InstallGuide />
        <Pricing />
        <PartnerSection />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
