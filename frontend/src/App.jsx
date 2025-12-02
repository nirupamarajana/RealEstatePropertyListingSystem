import Header from "./components/Header";
import Hero from "./components/Hero";
import FeaturedProperties from "./components/FeaturedProperties";
import AboutUs from "./components/AboutUs";
import WhyChooseUs from "./components/WhyChooseUs";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />

      <div className="pt-16">
        <Hero />
        <FeaturedProperties />
        <AboutUs />
        <WhyChooseUs />
        <Footer />
      </div>
    </div>
  );
}
