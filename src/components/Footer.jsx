import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-10 border-t border-slate-200/80 dark:border-slate-800 bg-[#FAF7F2] dark:bg-[#0B1120] z-10 transition-colors duration-300">
      {/* Extra right padding guarantees floating BackToTop never overlaps Footer controls at any width */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pr-20 sm:pr-36 footer-bar-flex">
        <div className="flex items-center gap-3">
          <img
            src="/ranadeep_avatar.jpg"
            alt={personalInfo.name}
            className="w-9 h-9 rounded-full object-cover object-top border border-slate-300 dark:border-slate-700"
          />
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{personalInfo.name}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">Pre-Final Year B.Tech AI &amp; ML · Woxsen University</p>
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="p-2.5 rounded-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-black dark:hover:text-amber-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm group"
          title="Back to Top"
          aria-label="Scroll footer back to top"
        >
          <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
}
