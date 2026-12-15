import React from 'react';
import { Download, Mail, ExternalLink, Sparkles } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="portfolio-section relative py-20 lg:py-24 z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-8">
          <span className="font-mono text-xs font-bold text-slate-400">01</span>
          <span className="w-8 h-px bg-slate-300 dark:bg-slate-700"></span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-slate-400">ABOUT ME</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column: Bio & Links */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] dark:text-slate-50 tracking-tight">
              Hi, I'm <span className="font-serif italic font-normal text-slate-700 dark:text-amber-300">{personalInfo.shortName}.</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
              Pre-final-year <strong className="text-slate-900 dark:text-white font-semibold">B.Tech AI &amp; Machine Learning</strong> student at Woxsen University with production experience in <strong className="text-slate-900 dark:text-white font-semibold">Full-Stack Web Development</strong>, Python, and Machine Learning.
            </p>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              I have delivered live client platforms using React, Tailwind CSS, Node.js, Express.js, Supabase, and PostgreSQL, alongside end-to-end ML pipelines. Currently seeking internship opportunities in Frontend Development, Full-Stack Development, Software Development Engineering (SDE), LLMs, and Generative AI.
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={personalInfo.resumeUrl}
                download="Ranadeep_Reddy_Yasa_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0F172A] dark:bg-amber-400 text-white dark:text-slate-950 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-slate-800 dark:hover:bg-amber-300 transition-all shadow-sm active:scale-95"
              >
                <Download size={14} />
                <span>Download CV</span>
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-full text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm"
              >
                <Github size={14} />
                <span>GitHub ↗</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-full text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm"
              >
                <Linkedin size={14} />
                <span>LinkedIn ↗</span>
              </a>
            </div>
          </div>

          {/* Center Column: Dedicated space for 3D Character centered on scroll */}
          <div className="hidden lg:block lg:col-span-2 h-[500px] pointer-events-none" aria-hidden="true" />

          {/* Right Column: Quick Facts & Quote */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm p-6 rounded-3xl border border-slate-200/90 dark:border-slate-700/80 shadow-sm space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                QUICK FACTS
              </p>
              <div className="grid grid-cols-2 gap-3.5">
                {personalInfo.quickFacts.map((fact, idx) => (
                  <div key={idx} className="p-3 bg-slate-50/90 dark:bg-slate-800/80 rounded-2xl border border-slate-200/70 dark:border-slate-700/70">
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold tracking-wider">{fact.label}</span>
                    <span className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 mt-0.5">{fact.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <blockquote className="font-serif italic text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed border-l-2 border-slate-400 dark:border-amber-400 pl-4 bg-white/90 dark:bg-slate-900/90 p-4 rounded-r-2xl shadow-sm">
              "{personalInfo.quote}"
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
