import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import NavBar from "./components/NavBar";
import PackagesSection from "./components/PackagesSection";
import ResultsSection from "./components/ResultsSection";
import ServicesSection from "./components/ServicesSection";
import WhyUsSection from "./components/WhyUsSection";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <NavBar />

      <main>
        <HeroSection />
        <ServicesSection />
        <ResultsSection />
        <WhyUsSection />
        <PackagesSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
