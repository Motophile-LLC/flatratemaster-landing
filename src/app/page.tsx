import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LeakageCalculator from "@/components/LeakageCalculator";
import Features from "@/components/Features";
import FinalCta from "@/components/FinalCta";
import MerchCta from "@/components/MerchCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <LeakageCalculator />
        <Features />
        <FinalCta />
        <MerchCta />
      </main>
      <Footer />
    </>
  );
}
