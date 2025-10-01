import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Cases from "./components/Cases";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Cases />
      <Footer />
    </div>
  );
}
