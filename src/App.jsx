import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Certificates from "./components/Certificates";
import Gallery from "./components/Gallery"; // <-- 1. Import Gallery
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-white w-full">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <Hero />
      </div>
      
      <About />
      <Experience />
      <Skills />
      <Certificates />
      
      {/* <-- 2. Add Gallery here */}
      <Gallery />
      
      <Footer />
    </div>
  );
}