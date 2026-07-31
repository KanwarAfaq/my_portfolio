import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BlogPost from "./components/BlogPost";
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
import AdminDashboard from "./components/admin/AdminDashboard";
import AdminExperience from "./components/admin/AdminExperience";
import AdminAbout from "./components/admin/AdminAbout";
import AdminCertificates from "./components/admin/AdminCertificates";
import AdminHero from "./components/admin/AdminHero";
// 1. NEW: Create a component specifically for your main scrolling page
// This groups all your sections so the Router can render them all at once on the home page.
function MainPortfolio() {
  return (
    <>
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
    </>
  );
}

export default function App() {
  // 2. State to track dark mode
  const [isDark, setIsDark] = useState(false);

  // 3. On load, check if they previously chose dark mode
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  // 4. The toggle function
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
    // 5. The Router MUST wrap the entire application
    <Router>
      {/* 6. I cleaned up the duplicate dark:bg-slate-900 classes here */}
      <div className="bg-white dark:bg-slate-900 w-full min-h-screen font-sans text-slate-900 dark:text-slate-50 selection:bg-blue-200 selection:text-blue-900 transition-colors duration-300 relative">
        
        {/* Floating Dark Mode Button (Now it stays visible on the Blog Post page too!) */}
        <button 
          onClick={toggleTheme}
          className="fixed top-6 right-6 z-50 p-3 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shadow-md hover:scale-110 border border-slate-200 dark:border-slate-700 transition-all duration-300"
          aria-label="Toggle Dark Mode"
        >
          <span className="text-xl leading-none block">{isDark ? "☀️" : "🌙"}</span>
        </button>

        {/* 7. Routes handle the page switching */}
        <Routes>
{/* --- ADMIN ROUTES --- */}
<Route path="/admin" element={<AdminDashboard />} />
<Route path="/admin/experience" element={<AdminExperience />} />
<Route path="/admin/about" element={<AdminAbout />} />
<Route path="/admin/certificates" element={<AdminCertificates />} />
<Route path="/admin/hero" element={<AdminHero />} />
{/* We will add more later like /admin/blog, /admin/certificates, etc. */}

          {/* Home Page: Renders all the grouped components */}
          <Route path="/" element={<MainPortfolio />} />
          
          {/* Article Page: Only renders the specific blog post */}
          <Route path="/post/:slug" element={<BlogPost />} />
        </Routes>

      </div>
    </Router>
  );
}