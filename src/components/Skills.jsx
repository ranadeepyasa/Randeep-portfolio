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
    <section id="skills" className="relative py-28 z-10 bg-white/50 backdrop-blur-xs border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-bold text-slate-400">02</span>
          <span className="w-8 h-px bg-slate-300"></span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-600">CAPABILITIES</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight">
              Technical <span className="font-serif italic font-normal text-slate-700">Skills.</span>
            </h2>
            <p className="text-slate-600 mt-2 max-w-xl">
              Organized directly from academic training, machine learning coursework, and hands-on production web engineering.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 md:justify-end">
            {skillsData.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategory(idx)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  activeCategory === idx
                    ? 'bg-[#0F172A] text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:text-black hover:bg-slate-100 border border-slate-200/80'
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        </div>

        {/* Active Category Display */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div>
              <h3 className="text-xl font-bold text-slate-900">{skillsData[activeCategory].category}</h3>
              <p className="text-xs text-slate-500">{skillsData[activeCategory].description}</p>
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
                className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 group flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center group-hover:bg-[#0F172A] group-hover:text-white transition-colors shrink-0">
                  <SkillIcon size={18} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-bold text-slate-900 text-sm">{skill.name}</h4>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold shrink-0">
                      {skill.level}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
                    <div
                      className="bg-[#0F172A] h-full rounded-full transition-all duration-500"
                      style={{
                        width: skill.level === 'Advanced' ? '88%' : '72%'
                      }}
                    />
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </div>

        {/* All Categories Overview Badges */}
        <div className="mt-14 pt-8 border-t border-slate-200 grid grid-cols-1 md:grid-cols-5 gap-6">
          {skillsData.map((cat, idx) => (
            <div
              key={idx}
              onClick={() => setActiveCategory(idx)}
              className={`cursor-pointer p-4 rounded-xl transition-all ${
                activeCategory === idx
                  ? 'bg-white shadow-sm border border-slate-300'
                  : 'hover:bg-white/60'
              }`}
            >
              <h5 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-2">
                {cat.category}
              </h5>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.slice(0, 4).map((s, sIdx) => (
                  <span
                    key={sIdx}
                    className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium"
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
