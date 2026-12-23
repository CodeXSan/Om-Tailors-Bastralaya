import TopStrip from "./components/layout/TopStrip";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import HeroSection from "./components/sections/HeroSection";
import StorySection from "./components/sections/StorySection";
import ServicesSection from "./components/sections/ServicesSection";
import PriceGuideSection from "./components/sections/PriceGuideSection";
import CtaSection from "./components/sections/CtaSection";
import ContactSection from "./components/sections/ContactSection";
import WhatsAppFloat from "./components/ui/WhatsAppFloat";

function App() {
  return (
    <div className="site-shell min-h-screen bg-[#171311] text-stone-100">
      <TopStrip />
      <Header />
      <main>
        <HeroSection />
        <StorySection />
        <ServicesSection />
        <PriceGuideSection />
        <CtaSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
