import React, { useState } from 'react';
import { ExternalLink, ArrowUpRight, FolderGit2, CheckCircle2, Sparkles } from 'lucide-react';
import { Github } from './Icons';
import { projectsData } from '../data/portfolioData';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(projectsData[0]);

  return (
    <section id="projects" className="relative py-28 z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-bold text-slate-400">03</span>
          <span className="w-8 h-px bg-slate-300"></span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-600">PORTFOLIO WORK</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-4xl sm:text-6xl font-extrabold text-[#0F172A] tracking-tight">
              Things I've <span className="font-serif italic font-normal text-slate-700">Built.</span>
            </h2>
            <p className="text-slate-600 mt-2 max-w-xl">
              Academic and engineering projects spanning graph algorithms, predictive machine learning models, and full-stack systems.
            </p>
          </div>
          <a
            href="https://github.com/ranadeepyasa"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-800 hover:text-black border-b border-slate-400 pb-1 w-fit group"
          >
            <span>View All on GitHub</span>
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Featured Interactive Project Spotlight & Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Spotlight Active Project Detail Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-xl relative overflow-hidden transition-all duration-300">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-[#0F172A] text-white flex items-center justify-center font-mono font-bold text-xs">
                  0{selectedProject.id}
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                  {selectedProject.category}
                </span>
              </div>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                {selectedProject.status}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              {selectedProject.title}
            </h3>

            <p className="text-base text-slate-700 leading-relaxed mb-6 font-normal">
              {selectedProject.summary}
            </p>

            {/* Technical Highlights */}
            <div className="mb-6 space-y-2.5">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                Key Technical Highlights
              </h4>
              <div className="space-y-2">
                {selectedProject.highlights.map((highlight, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technologies Badges */}
            <div className="pt-4 border-t border-slate-100">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-3">
                Stack & Technologies
              </h4>
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.technologies.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs px-3 py-1 rounded-lg bg-slate-100 text-slate-800 font-semibold"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0F172A] hover:bg-slate-800 text-white rounded-xl text-xs font-semibold uppercase tracking-wider transition-all shadow-xs"
                >
                  <Github size={14} />
                  <span>View Repository</span>
                </a>
              </div>
            </div>
          </div>

          {/* Project Selector List (Sidebar on desktop) */}
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-2">
              Select Project to Inspect
            </p>
            {projectsData.map((project) => {
              const isSelected = selectedProject.id === project.id;
              return (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className={`p-5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-white border-[#0F172A] shadow-md -translate-y-0.5'
                      : 'bg-white/70 hover:bg-white border-slate-200/80 hover:border-slate-300 shadow-2xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-xs font-bold text-slate-400">
                      0{project.id}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                      {project.category.split('&')[0]}
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-900 leading-snug">
                    {project.title}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                    {project.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
