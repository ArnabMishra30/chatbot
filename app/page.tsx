import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Tripod from "@/components/Tripod";
import Services from "@/components/Services";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <Tripod />
      <Services />
      <About />
      <Testimonials />
      <Blog />
      <CTA />
      <Footer />
      <Chatbot />
    </main>
  );
}
