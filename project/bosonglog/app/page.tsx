import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Solution from "./components/Solution";
import Services from "./components/Services";
import HowItWorks from "./components/HowItWorks";
import TestimonialsColumns from "./components/TestimonialsColumns";
import BrandStory from "./components/BrandStory";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import ContactModal from "./components/ContactModal";

export default function Home() {
  return (
    <main>
      <Hero />
      <Problem />
      <Solution />
      <Services />
      <HowItWorks />
      <TestimonialsColumns />
      <BrandStory />
      <CTA />
      <Footer />
      <ContactModal />
    </main>
  );
}
