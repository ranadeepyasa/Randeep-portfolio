import React from 'react';
import { Briefcase, GraduationCap, Award, ExternalLink, Calendar, MapPin, CheckCircle, Trophy } from 'lucide-react';
import { experienceData, educationData, certificationsData, activitiesAndStrengthsData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="portfolio-section relative py-20 lg:py-24 z-10 bg-white/60 dark:bg-[#0F172A]/75 backdrop-blur-sm border-y border-slate-200/60 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-bold text-slate-400">04</span>
          <span className="w-8 h-px bg-slate-300 dark:bg-slate-700"></span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-slate-400">JOURNEY &amp; CREDENTIALS</span>
        </div>

        <div className="mb-14">
          <h2 className="text-4xl sm:text-6xl font-extrabold text-[#0F172A] dark:text-slate-50 tracking-tight">
            Education &amp; <span className="font-serif italic font-normal text-slate-700 dark:text-amber-300">Experience.</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mt-2 max-w-xl">
            My formal engineering academics, internship milestones, client frontend deliverables, and verified certifications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Education & Experience Timeline */}
          <div className="lg:col-span-7 space-y-10">
            {/* Education Highlight */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <GraduationCap size={16} />
                <span>Formal Education</span>
              </div>

              {educationData.map((edu, idx) => (
                <div key={idx} className="interactive-card bg-white dark:bg-slate-900 rounded-3xl p-7 shadow-sm relative">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono font-bold px-3 py-1 bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 rounded-full border border-amber-200 dark:border-amber-800">
                      {edu.period}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{edu.status}</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50">{edu.degree}</h3>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{edu.major}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
                    <span className="font-bold text-slate-800 dark:text-slate-200">{edu.institution}</span> · {edu.location}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <p className="text-[11px] font-mono font-bold uppercase text-slate-400 mb-2">
                      Key Curriculum &amp; Coursework
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((course, cIdx) => (
                        <span key={cIdx} className="text-xs px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Practical Experience */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Briefcase size={16} />
                <span>Industry &amp; Project Experience</span>
              </div>

              <div className="space-y-4">
                {experienceData.map((exp, idx) => (
                  <div key={idx} className="interactive-card bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono font-semibold px-2.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-md">
                        {exp.period}
                      </span>
                      <span className="text-xs text-slate-400 font-mono uppercase tracking-wider">
                        {exp.type}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-slate-900 dark:text-slate-50">{exp.title}</h4>
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-3">{exp.organization}</p>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                      {exp.description}
                    </p>

                    {exp.highlights && exp.highlights.length > 0 && (
                      <ul className="space-y-1.5 mb-4">
                        {exp.highlights.map((item, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            <CheckCircle size={13} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {exp.url && (
                      <div className="mb-4">
                        <a
                          href={exp.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] dark:text-amber-300 hover:underline break-all"
                        >
                          <span>Live Website: {exp.displayUrl}</span>
                          <ExternalLink size={12} className="shrink-0" />
                        </a>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                      {exp.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="text-[11px] px-2 py-0.5 rounded-md bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700 font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Verified Certifications & Core Strengths */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Award size={16} />
                <span>Verified Certifications</span>
              </div>

              <div className="space-y-3">
                {certificationsData.map((cert, idx) => (
                  <div
                    key={idx}
                    className="interactive-card bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-amber-300 flex items-center justify-center shrink-0 group-hover:bg-[#0F172A] dark:group-hover:bg-amber-400 group-hover:text-white dark:group-hover:text-slate-950 transition-colors">
                        <Award size={18} />
                      </div>
                      <div>
                        <h5 className="font-bold text-sm text-slate-900 dark:text-slate-100 leading-snug">{cert.title}</h5>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{cert.issuer}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono uppercase font-semibold px-2 py-0.5 rounded-md bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700 shrink-0">
                      {cert.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Activities & Core Strengths */}
            <div className="bg-[#0F172A] dark:bg-slate-900 text-white rounded-3xl p-7 shadow-lg border border-transparent dark:border-slate-700/80 space-y-6">
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 mb-2 flex items-center gap-2">
                  <Trophy size={14} />
                  <span>Activities &amp; Hackathons</span>
                </h4>
                <div className="space-y-2">
                  {activitiesAndStrengthsData.activities.map((activity, aIdx) => (
                    <p key={aIdx} className="text-sm text-slate-300 leading-relaxed">
                      {activity}
                    </p>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-slate-800">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 mb-4">
                  Core Strengths
                </h4>

                <div className="grid grid-cols-2 gap-3">
                  {activitiesAndStrengthsData.strengths.map((strength, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                      <span>{strength}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
