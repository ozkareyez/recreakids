import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Proyectos from "@/components/Proyectos";
import Testimonios from "@/components/Testimonios";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Services />
      <Gallery />
      <Proyectos />
      <Testimonios />
      <Faq />
      <Contact />
      <Footer />
    </>
  );
}
