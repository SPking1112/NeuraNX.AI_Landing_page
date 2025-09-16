import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import CloudNNX from "@/components/CloudNNX";
import ProductsPreview from "@/components/ProductsPreview";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <HeroSection />
      <WhyChooseUs />
      <CloudNNX />
      <ProductsPreview />
      <Footer />
    </div>
  );
};

export default Index;
