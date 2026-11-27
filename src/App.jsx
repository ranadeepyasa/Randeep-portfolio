import React from 'react';
import Navbar from './components/Navbar';
import ThreeScene from './components/ThreeCanvas/ThreeScene';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#FAF7F2] text-[#0F172A] selection:bg-[#0F172A] selection:text-white">
      {/* Real-time Three.js 3D Character Canvas */}
      <ThreeScene isCinematic={false} />

      {/* Website Navigation Header */}
      <Navbar />

      {/* Main Portfolio Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* Website Footer */}
      <Footer />
    </div>
  );
}
