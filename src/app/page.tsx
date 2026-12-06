import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import InstallGuide from "@/components/InstallGuide";
import Pricing from "@/components/Pricing";
import PartnerSection from "@/components/PartnerSection";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <Features />
        <InstallGuide />
        <Pricing />
        <PartnerSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
