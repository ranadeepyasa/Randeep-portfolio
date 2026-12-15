import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  Box,
  Boxes,
  Brain,
  CheckCircle2,
  Code2,
  Coffee,
  Component,
  Cpu,
  Database,
  FileCode,
  Filter,
  GitBranch,
  HardDrive,
  Layers,
  Layout,
  Network,
  Palette,
  Smartphone,
  Sparkles,
  Table,
  Terminal,
  Workflow,
  Zap,
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';

const ICON_MAP = {
  Activity,
  BarChart3,
  Box,
  Boxes,
  Brain,
  CheckCircle2,
  Code2,
  Coffee,
  Component,
  Cpu,
  Database,
  FileCode,
  Filter,
  GitBranch,
  HardDrive,
  Layers,
  Layout,
  Network,
  Palette,
  Smartphone,
  Sparkles,
  Table,
  Terminal,
  Workflow,
  Zap,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="portfolio-section relative py-20 lg:py-24 z-10 bg-white/60 dark:bg-[#0F172A]/75 backdrop-blur-sm border-y border-slate-200/60 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-bold text-slate-400">02</span>
          <span className="w-8 h-px bg-slate-300 dark:bg-slate-700"></span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-slate-400">CAPABILITIES</span>
        </div>

        <div className="space-y-6 mb-10">
          <div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] dark:text-slate-50 tracking-tight">
              Technical <span className="font-serif italic font-normal text-slate-700 dark:text-amber-300">Skills.</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
              Organized directly from academic training, machine learning coursework, and hands-on production web engineering.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Skill categories">
            {skillsData.map((cat, idx) => (
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === idx}
                key={idx}
                onClick={() => setActiveCategory(idx)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  activeCategory === idx
                    ? 'bg-[#0F172A] dark:bg-amber-400 text-white dark:text-slate-950 shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-black dark:hover:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/90 dark:border-slate-700'
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        </div>

        {/* Active Category Display */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">{skillsData[activeCategory].category}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{skillsData[activeCategory].description}</p>
            </div>
            <span className="text-xs font-mono font-semibold text-slate-400">
              {skillsData[activeCategory].skills.length} Competencies
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillsData[activeCategory].skills.map((skill, sIdx) => {
              const SkillIcon = ICON_MAP[skill.icon] || CheckCircle2;
              return (
              <div
                key={sIdx}
                className="interactive-card bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 shadow-sm group flex items-center gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-amber-300 flex items-center justify-center group-hover:bg-[#0F172A] dark:group-hover:bg-amber-400 group-hover:text-white dark:group-hover:text-slate-950 transition-colors shrink-0">
                  <SkillIcon size={18} />
                </div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm leading-snug">{skill.name}</h4>
              </div>
              );
            })}
          </div>
        </div>

        {/* All Categories Overview Badges */}
        <div className="mt-14 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-5 gap-6">
          {skillsData.map((cat, idx) => (
            <div
              key={idx}
              onClick={() => setActiveCategory(idx)}
              className={`cursor-pointer p-4 rounded-xl transition-all ${
                activeCategory === idx
                  ? 'bg-white dark:bg-slate-900 shadow-sm border border-slate-300 dark:border-amber-400/60'
                  : 'hover:bg-white/60 dark:hover:bg-slate-800/60'
              }`}
            >
              <h5 className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                {cat.category}
              </h5>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.slice(0, 4).map((s, sIdx) => (
                  <span
                    key={sIdx}
                    className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                  >
                    {s.name}
                  </span>
                ))}
                {cat.skills.length > 4 && (
                  <span className="text-[10px] px-1.5 py-0.5 text-slate-400 font-mono">
                    +{cat.skills.length - 4} more
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
