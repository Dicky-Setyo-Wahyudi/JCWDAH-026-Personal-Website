import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("about");
  const [open, setOpen] = useState(false);

  useEffect(() => {
  const handleScroll = () => {
    const sections = ["about","skills", "portfolio","contact"];

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (!element) return;

      const top = element.offsetTop - 120;
      const bottom = top + element.offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) 
          {
            setActiveSection(section);
          }
      });
    };
    
    window.addEventListener("scroll", handleScroll);
    return () =>
        window.removeEventListener("scroll", handleScroll);
    }, []);
  
    return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex justify-between items-center">
        <h1 className="heading-font text-2xl font-bold text-violet-500"> Dicky.dev </h1>
        <div className="hidden md:flex gap-8">
          <a href="#about" className={`transition-colors duration-300 hover:text-violet-400 ${activeSection === "about" ? "text-violet-400" : "text-slate-300"}`}> About </a>
          <a href="#skills" className={`transition-colors duration-300 hover:text-violet-400 ${activeSection === "skills" ? "text-violet-400" : "text-slate-300"}`}> Skills </a>
          <a href="#portfolio" className={`transition-colors duration-300 hover:text-violet-400 ${activeSection === "portfolio" ? "text-violet-400" : "text-slate-300"}`}> Portfolio </a>
          <a href="#contact" className={`transition-colors duration-300 hover:text-violet-400 ${activeSection === "contact" ? "text-violet-400" : "text-slate-300"}`}> Contact </a>
        </div>
        <button className=" md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden absolute top-full left-0 w-full bg-slate-950 border-t border-white/10">
          <div className="flex flex-col p-6 gap-4">
            <a href="#about" onClick={() => setOpen(false)} className={`transition-colors duration-300 hover:text-violet-400 ${activeSection === "about" ? "text-violet-400" : "text-slate-300"}`}>About</a>
            <a href="#skills" onClick={() => setOpen(false)} className={`transition-colors duration-300 hover:text-violet-400 ${activeSection === "skills" ? "text-violet-400" : "text-slate-300"}`}>Skills</a>
            <a href="#portfolio" onClick={() => setOpen(false)} className={`transition-colors duration-300 hover:text-violet-400 ${activeSection === "portfolio" ? "text-violet-400" : "text-slate-300"}`}>Portfolio</a>
            <a href="#contact" onClick={() => setOpen(false)} className={`transition-colors duration-300 hover:text-violet-400 ${activeSection === "contact" ? "text-violet-400" : "text-slate-300"}`}>Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar