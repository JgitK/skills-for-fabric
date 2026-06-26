import About from "@/components/About";
import Brands from "@/components/Brands";
import Contact from "@/components/Contact";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import ScrollProgress from "@/components/ScrollProgress";
import Services from "@/components/Services";
import Stats from "@/components/Stats";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Nav />
      <Hero />
      <Brands />
      <About />
      <Gallery />
      <Stats />
      <Services />
      <Contact />
    </main>
  );
}
