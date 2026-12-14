import React from 'react';
import { ArrowUp, Heart, Mail } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 border-t border-slate-200/80 bg-[#FAF7F2] z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img
            src="/ranadeep_avatar.jpg"
            alt={personalInfo.name}
            className="w-9 h-9 rounded-full object-cover object-top border border-slate-300"
          />
          <div>
            <p className="text-sm font-bold text-slate-900">{personalInfo.name}</p>
            <p className="text-xs text-slate-500 font-mono">Pre-Final Year B.Tech AI &amp; ML · Woxsen University</p>
          </div>
        </div>

        <div className="text-xs text-slate-500 text-center">
          Crafted with React, Three.js & WebGL Audio Visemes · © {new Date().getFullYear()} All rights reserved.
        </div>

        <button
          onClick={scrollToTop}
          className="p-2.5 rounded-full bg-white border border-slate-300 text-slate-700 hover:text-black hover:bg-slate-50 transition-all shadow-2xs group"
          title="Back to Top"
        >
          <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
}
