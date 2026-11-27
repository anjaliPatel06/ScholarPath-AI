import FeaturesSection from "@/components/FeaturesSection";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ProblemSection from "@/components/ProblemSection";
import SecuritySection from "@/components/SecuritySection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />

      <section className="hero-gradient pt-5">
        {/* Hero section will come here */}
        <Hero></Hero>
        <ProblemSection/>
        <FeaturesSection/>
        <SecuritySection/>
        <CTASection/>
        <Footer/>
      </section>
      
    </main>
  );
}