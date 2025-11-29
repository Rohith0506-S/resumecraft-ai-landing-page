import Hero from "../components/Hero";
import Features from "../components/Features";
import Highlights from "../components/Highlights";
import Reviews from "../components/Reviews";
import Pricing from "../components/Pricing";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="bg-[#050816]">
      <Hero />
      <Features />
      <Highlights />
      <Reviews />
      <Pricing />
      <Contact />
      <Footer />
    </main>
  );
}
