import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import CoffeeMenu from "@/components/CoffeeMenu";
import Roasting from "@/components/Roasting";
import Reviews from "@/components/Reviews";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Marquee />
      <CoffeeMenu />
      <Roasting />
      <Reviews />
      <Marquee />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
