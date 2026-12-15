import React, { useState, useEffect } from 'react';
import { Menu, X, Download, Mail, Sun, Moon } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { personalInfo } from '../data/portfolioData';
import VoiceController from './VoiceController';

/**
 * Sticky top navigation bar supporting desktop/tablet links, mobile drawer,
 * AI Voice controller, resume download, and dark/light theme toggle.
 */
export default function Navbar({ theme = 'light', onToggleTheme }) {
  // Tracks whether user has scrolled down to apply opaque navbar styling
  const [scrolled, setScrolled] = useState(false);
  // Controls mobile navigation drawer open/close state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDarkMode = theme === 'dark';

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
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-1.5 sm:gap-4">
        {/* Brand Logo & Profile Avatar */}
        <a href="#" className="flex items-center gap-2 sm:gap-3.5 group min-w-0">
          <div className="relative w-8 h-8 sm:w-11 sm:h-11 rounded-full overflow-hidden border-2 border-white dark:border-slate-700 shadow-sm ring-1 ring-slate-200/90 dark:ring-slate-700 group-hover:ring-slate-400 dark:group-hover:ring-amber-400 transition-all shrink-0">
            <img
              src="/ranadeep_avatar.jpg"
              alt={personalInfo.name}
              className="w-full h-full object-cover object-top scale-105 group-hover:scale-110 transition-transform duration-300"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-bold text-[11.5px] sm:text-sm lg:text-base text-[#0F172A] dark:text-slate-50 leading-tight group-hover:text-slate-700 dark:group-hover:text-amber-300 transition-colors whitespace-nowrap truncate">
              {personalInfo.name}
            </span>
            <span className="text-[9px] sm:text-[11px] text-slate-500 dark:text-slate-400 font-medium tracking-wide uppercase whitespace-nowrap">
              AI &amp; Full Stack
            </span>
          </div>
        </a>

        {/* Desktop & Tablet Nav Links */}
        <nav className="hidden md:flex items-center gap-3.5 lg:gap-7" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs lg:text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-amber-300 transition-colors relative py-1 whitespace-nowrap after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#0F172A] dark:after:bg-amber-400 hover:after:w-full after:transition-all after:duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Actions: Theme Toggle + Voice Controller + Resume Download (Tablet & Desktop) */}
        <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDarkMode}
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-[#0F172A] dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center shadow-sm transition-all active:scale-95"
          >
            {isDarkMode ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </button>

          <VoiceController compact={true} />

          <a
            href={personalInfo.resumeUrl}
            download="Ranadeep_Reddy_Yasa_Resume.pdf"
            className="flex items-center gap-1.5 lg:gap-2 px-3 lg:px-4 py-1.5 lg:py-2 text-xs font-semibold uppercase tracking-wider text-[#0F172A] dark:text-slate-100 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-full hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-slate-400 dark:hover:border-amber-400 transition-all active:scale-95 shadow-sm whitespace-nowrap"
          >
            <Download size={14} />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Controls: Theme Toggle + Voice Controller + Drawer Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 md:hidden shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDarkMode}
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="w-8 h-8 rounded-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-[#0F172A] dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center shadow-sm transition-all active:scale-95 shrink-0"
          >
            {isDarkMode ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
          </button>

          <VoiceController compact={true} />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 sm:p-2 text-slate-700 dark:text-slate-200 hover:text-black dark:hover:text-white rounded-lg"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF7F2] dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-6 shadow-xl animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-800 dark:text-slate-200 hover:text-black dark:hover:text-amber-300 py-2 border-b border-slate-100 dark:border-slate-800"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <a
                href={personalInfo.resumeUrl}
                download="Ranadeep_Reddy_Yasa_Resume.pdf"
                className="flex items-center justify-center gap-2 w-full py-3 bg-[#0F172A] dark:bg-amber-400 text-white dark:text-slate-950 rounded-xl text-sm font-semibold"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a>
              <div className="flex items-center justify-center gap-4 pt-2 text-slate-600 dark:text-slate-300">
                <a href={personalInfo.github} target="_blank" rel="noreferrer" className="p-2 hover:text-black dark:hover:text-amber-300">
                  <Github size={20} />
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="p-2 hover:text-black dark:hover:text-amber-300">
                  <Linkedin size={20} />
                </a>
                <a href={`mailto:${personalInfo.email}`} className="p-2 hover:text-black dark:hover:text-amber-300">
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
