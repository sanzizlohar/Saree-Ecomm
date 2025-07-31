import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MarqueeText from "@/components/MarqueeText";
import FeaturedProducts from "@/components/FeaturedProducts";
import CategoryShowcase from "@/components/CategoryShowcase";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <MarqueeText />
      <Hero />
      <FeaturedProducts />
      <CategoryShowcase />
      <Footer />
    </div>
  );
};

export default Index;
