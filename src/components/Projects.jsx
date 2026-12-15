import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(projectsData[0]);

  return (
    <section id="projects" className="portfolio-section relative py-20 lg:py-24 z-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-bold text-slate-400">03</span>
          <span className="w-8 h-px bg-slate-300 dark:bg-slate-700"></span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-slate-400">PORTFOLIO WORK</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-4xl sm:text-6xl font-extrabold text-[#0F172A] dark:text-slate-50 tracking-tight">
              Things I've <span className="font-serif italic font-normal text-slate-700 dark:text-amber-300">Built.</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mt-2 max-w-xl">
              Academic and engineering projects spanning graph algorithms, predictive machine learning models, and full-stack systems.
            </p>
          </div>
          <a
            href="https://github.com/ranadeepyasa"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 hover:text-black dark:hover:text-amber-300 border-b border-slate-400 dark:border-slate-600 pb-1 w-fit group"
          >
            <span>View All on GitHub</span>
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Featured Interactive Project Spotlight & Cards Grid (CSS Grid + @media in style.css) */}
        <div className="projects-showcase-grid">
          {/* Spotlight Active Project Detail Card */}
          <div className="interactive-card bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#0F172A] dark:bg-amber-400 text-white dark:text-slate-950 flex items-center justify-center font-mono font-bold text-xs">
                  0{selectedProject.id}
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {selectedProject.category}
                </span>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                {selectedProject.status}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight mb-4">
              {selectedProject.title}
            </h3>

            <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-6 font-normal">
              {selectedProject.summary}
            </p>

            {/* Technical Highlights */}
            <div className="mb-6 space-y-2.5">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                Key Technical Highlights
              </h4>
              <div className="space-y-2">
                {selectedProject.highlights.map((highlight, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                    <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies Badges */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-3">
                Stack &amp; Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Project Selector List (Sidebar on desktop/laptop, vertical stack on mobile/tablet) */}
          <div className="space-y-3">
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
              Select Project to Inspect
            </p>
            {projectsData.map((project) => {
              const isSelected = selectedProject.id === project.id;
              return (
                <button
                  type="button"
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  aria-pressed={isSelected}
                  className={`project-selector-card p-5 rounded-2xl border ${
                    isSelected
                      ? 'bg-white dark:bg-slate-900 border-[#0F172A] dark:border-amber-400 shadow-md -translate-y-0.5'
                      : 'bg-white/85 dark:bg-slate-900/75 hover:bg-white dark:hover:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-600 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-xs font-bold text-slate-400">
                      0{project.id}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {project.category.split('&')[0]}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100 leading-snug">
                    {project.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
                    {project.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
