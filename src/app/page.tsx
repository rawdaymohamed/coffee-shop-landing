import About from "@/components/About";
import Hero from "@/components/Hero";
import FeaturedMenu from "@/components/FeaturedMenu";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import LocationHours from "@/components/LocationHours";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <>
      <main className="min-h-screen overflow-x-hidden bg-[#f8f0e6] text-[#2f2118]">
        <Hero />
        <FeaturedMenu />
        <WhyChooseUs />
        <About />
        <Testimonials />
        <LocationHours />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
