import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Portfolio from "./components/sections/Portofolio";
import Experience from "./components/sections/Experience";
import Testimonials from "./components/sections/Testimonial";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";
import ScrollProgress from "./components/layout/ScrollProgress";

function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Portfolio />
      <Experience />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}

export default App;