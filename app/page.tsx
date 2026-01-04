

import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Actions from "./components/Actions";
import Analytics from "./components/Analytics";
import Tokenomics from "./components/Tokenomics";
import Articles from "./components/Articles";
import FAQ from "./components/FAQ";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#140e15] text-[#f2edf3]">
      <Navbar />
      <Hero /> 
      <Actions />
      <Analytics />
      <Tokenomics />
      <Articles />
      <FAQ />
      <CTASection />
      <Footer />
    </main>
  );
}
