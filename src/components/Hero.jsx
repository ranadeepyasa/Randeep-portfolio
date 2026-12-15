import React from 'react';
import { ArrowRight, Download, MapPin, GraduationCap } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 md:pt-28 pb-12 md:pb-16 overflow-hidden">
      {/* Editorial Background Watermark Typography */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
        <span className="text-[14vw] font-black uppercase text-slate-900/[0.03] dark:text-slate-100/[0.04] tracking-tighter leading-none transform -translate-y-8">
          RANADEEP
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full z-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center min-h-[75vh]">
        {/* Mobile-only top 3D Character Portrait Stage (prevents text overlap on 360px/390px screens) */}
        <div className="md:hidden h-[220px] sm:h-[260px] pointer-events-none" aria-hidden="true" />

        {/* Left Column: Editorial Information & Controls */}
        <div className="md:col-span-7 flex flex-col justify-center space-y-5 md:space-y-6 max-w-2xl bg-[#FAF7F2] dark:bg-[#0F172A] md:bg-transparent dark:md:bg-transparent rounded-3xl p-5 sm:p-6 md:p-0 border border-slate-200/90 dark:border-slate-700/80 md:border-none shadow-md md:shadow-none">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 dark:bg-slate-800/95 border border-slate-200/80 dark:border-slate-700 shadow-sm w-fit">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-slate-200 tracking-wide">
              Pre-Final Year · B.Tech AI &amp; ML · Open to Internships
            </span>
          </div>

          {/* Heading */}
          <div className="space-y-2">
            <p className="text-xs sm:text-sm font-bold tracking-widest text-slate-500 dark:text-slate-400 uppercase">
              {personalInfo.name}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-[#0F172A] dark:text-slate-50 tracking-tight leading-[1.08]">
              Full Stack &amp; <br />
              <span className="font-serif italic font-normal text-slate-800 dark:text-amber-300">AI Engineer.</span>
            </h1>
          </div>

          {/* Tagline / Summary */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            Pre-final-year B.Tech AI &amp; ML student building production full-stack web apps with React, Node.js, Express.js &amp; PostgreSQL alongside Python ML pipelines. Seeking internships in Frontend, Full-Stack, SDE, LLMs &amp; Generative AI.
          </p>

          {/* Location & Institution Tags */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-medium text-slate-500 dark:text-slate-400 pt-1">
            <div className="flex items-center gap-1.5">
              <MapPin size={14} className="text-slate-400" />
              <span>Hyderabad, India</span>
            </div>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <div className="flex items-center gap-1.5">
              <GraduationCap size={14} className="text-slate-400" />
              <span>Batch 2024 – 2028</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#0F172A] dark:bg-amber-400 hover:bg-slate-800 dark:hover:bg-amber-300 text-white dark:text-slate-950 rounded-full font-semibold text-sm transition-all shadow-md hover:shadow-lg active:scale-95 group"
            >
              <span>Explore Projects</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href={personalInfo.resumeUrl}
              download="Ranadeep_Reddy_Yasa_Resume.pdf"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-[#0F172A] dark:text-slate-100 border border-slate-300 dark:border-slate-700 rounded-full font-semibold text-sm transition-all shadow-sm hover:shadow-md active:scale-95"
            >
              <Download size={16} />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Right Column: Spacing reserved for 3D Character on Tablet/Laptop/Desktop */}
        <div className="hidden md:block md:col-span-5 h-[460px] lg:h-[600px] pointer-events-none" aria-hidden="true">
          {/* Character renders directly inside ThreeScene in this viewport region */}
        </div>
      </div>
    </section>
  );
}
