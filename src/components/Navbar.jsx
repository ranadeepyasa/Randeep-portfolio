import React, { useState, useEffect } from 'react';
import { Menu, X, Download, ArrowUpRight, Mail } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { personalInfo } from '../data/portfolioData';
import VoiceController from './VoiceController';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`site-header fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'site-header--scrolled py-3' : 'py-3.5 md:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo & Profile Avatar */}
        <a href="#" className="flex items-center gap-2.5 sm:gap-3.5 group min-w-0">
          <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden border-2 border-white shadow-sm ring-1 ring-slate-200/90 group-hover:ring-slate-400 transition-all shrink-0">
            <img
              src="/ranadeep_avatar.jpg"
              alt={personalInfo.name}
              className="w-full h-full object-cover object-top scale-105 group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-bold text-xs sm:text-sm lg:text-base text-[#0F172A] leading-tight group-hover:text-slate-700 transition-colors whitespace-nowrap truncate">
              {personalInfo.name}
            </span>
            <span className="text-[9.5px] sm:text-[11px] text-slate-500 font-medium tracking-wide uppercase whitespace-nowrap">
              AI &amp; Full Stack
            </span>
          </div>
        </a>

        {/* Desktop & Tablet Nav Links */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-8" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs lg:text-sm font-medium text-slate-700 hover:text-[#0F172A] transition-colors relative py-1 whitespace-nowrap after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#0F172A] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Actions: Voice Controller + Resume Download (visible on Tablet & Desktop) */}
        <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
          <VoiceController compact={true} />

          <a
            href={personalInfo.resumeUrl}
            download="Ranadeep_Reddy_Yasa_Resume.pdf"
            className="flex items-center gap-1.5 lg:gap-2 px-3 lg:px-4 py-1.5 lg:py-2 text-xs font-semibold uppercase tracking-wider text-[#0F172A] bg-white border border-slate-300 rounded-full hover:bg-slate-50 hover:border-slate-400 transition-all active:scale-95 shadow-sm whitespace-nowrap"
          >
            <Download size={14} />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 md:hidden shrink-0">
          <VoiceController compact={true} />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:text-black rounded-lg"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF7F2] border-b border-slate-200 px-6 py-6 shadow-xl animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-800 hover:text-black py-2 border-b border-slate-100"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <a
                href={personalInfo.resumeUrl}
                download="Ranadeep_Reddy_Yasa_Resume.pdf"
                className="flex items-center justify-center gap-2 w-full py-3 bg-[#0F172A] text-white rounded-xl text-sm font-semibold"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a>
              <div className="flex items-center justify-center gap-4 pt-2 text-slate-600">
                <a href={personalInfo.github} target="_blank" rel="noreferrer" className="p-2 hover:text-black">
                  <Github size={20} />
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="p-2 hover:text-black">
                  <Linkedin size={20} />
                </a>
                <a href={`mailto:${personalInfo.email}`} className="p-2 hover:text-black">
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
