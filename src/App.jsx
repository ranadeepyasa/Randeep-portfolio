import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ThreeScene from './components/ThreeCanvas/ThreeScene';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

// localStorage key used to persist the user's selected color theme across page reloads
const THEME_STORAGE_KEY = 'portfolio_theme';

export default function App() {
  // Initialize theme state lazily from localStorage; fallback safely to 'light'
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      return savedTheme === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  // Synchronize Tailwind's root .dark class, data attribute, and localStorage whenever theme changes
  useEffect(() => {
    const rootElement = document.documentElement;
    const isDarkMode = theme === 'dark';

    rootElement.classList.toggle('dark', isDarkMode);
    rootElement.dataset.theme = theme;

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota or privacy-mode errors safely
    }
  }, [theme]);

  // Event handler passed to Navbar button to switch between light and dark themes
  const handleToggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="relative min-h-screen bg-[#FAF7F2] dark:bg-[#0B1120] text-[#0F172A] dark:text-slate-100 selection:bg-[#0F172A] selection:text-white dark:selection:bg-amber-400 dark:selection:text-slate-950 transition-colors duration-300">
      {/* Real-time Three.js 3D Character Canvas (synced with active theme) */}
      <ThreeScene isCinematic={false} theme={theme} />

      {/* Website Navigation Header with Dark/Light Mode Switcher */}
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      {/* Main Portfolio Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* Scroll-activated Floating Back to Top Button (appears after 300px scroll) */}
      <BackToTop />

      {/* Website Footer */}
      <Footer />
    </div>
  );
}
