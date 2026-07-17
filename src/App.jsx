import { useState, useEffect } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import JobPreferences from "./components/JobPreferences";
import Experience from "./components/Experience";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Certificates from "./components/Certificates";
import Gallery from "./components/Gallery";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Blog from "./components/Blog";

export default function App() {
  // 1. State to track dark mode
  const [isDark, setIsDark] = useState(false);

  // 2. On load, check if they previously chose dark mode
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  // 3. The toggle function (flips the switch for the whole HTML document)
  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  return (
    // Notice the dark:bg-slate-900 here which changes the very back layer of the site
    <div className="bg-white dark:bg-slate-900 dark:bg-slate-900 w-full selection:bg-blue-200 selection:text-blue-900 transition-colors duration-300 relative">
      
      {/* 4. The Floating Dark Mode Button */}
      <button 
        onClick={toggleTheme}
        className="fixed top-6 right-6 z-50 p-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300   dark:text-slate-300 shadow-md hover:scale-110 border border-slate-200 dark:border-slate-700  dark:border-slate-700 transition-all duration-300"
        aria-label="Toggle Dark Mode"
      >
        <span className="text-xl leading-none block">{isDark ? "☀️" : "🌙"}</span>
      </button>

      <Hero />
      <About />
      <JobPreferences />
      <Experience />
      <Services />
      <Skills />
      <Certificates />
      <Blog />
      <Gallery />
      <CTA />
      <Footer />
      
    </div>
  );
}