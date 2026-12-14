import React from 'react';
import { Briefcase, GraduationCap, Award, ExternalLink, Calendar, MapPin, CheckCircle, Trophy } from 'lucide-react';
import { experienceData, educationData, certificationsData, activitiesAndStrengthsData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 z-10 bg-white/50 backdrop-blur-xs border-y border-slate-200/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-bold text-slate-400">04</span>
          <span className="w-8 h-px bg-slate-300"></span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-600">JOURNEY & CREDENTIALS</span>
        </div>

        <div className="mb-14">
          <h2 className="text-4xl sm:text-6xl font-extrabold text-[#0F172A] tracking-tight">
            Education & <span className="font-serif italic font-normal text-slate-700">Experience.</span>
          </h2>
          <p className="text-slate-600 mt-2 max-w-xl">
            My formal engineering academics, internship milestones, client frontend deliverables, and verified certifications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Education & Experience Timeline */}
          <div className="lg:col-span-7 space-y-10">
            {/* Education Highlight */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-slate-500">
                <GraduationCap size={16} />
                <span>Formal Education</span>
              </div>

              {educationData.map((edu, idx) => (
                <div key={idx} className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-sm relative">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono font-bold px-3 py-1 bg-amber-50 text-amber-800 rounded-full border border-amber-200">
                      {edu.period}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{edu.status}</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">{edu.degree}</h3>
                  <p className="text-sm font-semibold text-slate-700">{edu.major}</p>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                    <span className="font-bold text-slate-800">{edu.institution}</span> · {edu.location}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <p className="text-[11px] font-mono font-bold uppercase text-slate-400 mb-2">
                      Key Curriculum & Coursework
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((course, cIdx) => (
                        <span key={cIdx} className="text-xs px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-medium">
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
              <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-slate-500">
                <Briefcase size={16} />
                <span>Industry & Project Experience</span>
              </div>

              <div className="space-y-4">
                {experienceData.map((exp, idx) => (
                  <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm hover:shadow-md transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono font-semibold px-2.5 py-0.5 bg-slate-100 text-slate-700 rounded-md">
                        {exp.period}
                      </span>
                      <span className="text-xs text-slate-400 font-mono uppercase tracking-wider">
                        {exp.type}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-slate-900">{exp.title}</h4>
                    <p className="text-xs font-semibold text-slate-600 mb-3">{exp.organization}</p>

                    <p className="text-sm text-slate-600 leading-relaxed mb-3">
                      {exp.description}
                    </p>

                    {exp.highlights && exp.highlights.length > 0 && (
                      <ul className="space-y-1.5 mb-4">
                        {exp.highlights.map((item, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                            <CheckCircle size={13} className="text-emerald-600 shrink-0 mt-0.5" />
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
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] hover:underline"
                        >
                          <span>Live Website: {exp.displayUrl}</span>
                          <ExternalLink size={12} />
                        </a>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                      {exp.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="text-[11px] px-2 py-0.5 rounded-md bg-slate-50 text-slate-600 border border-slate-200/60 font-medium">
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
              <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-wider text-slate-500">
                <Award size={16} />
                <span>Verified Certifications</span>
              </div>

              <div className="space-y-3">
                {certificationsData.map((cert, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-4.5 border border-slate-200/90 shadow-xs flex items-center justify-between gap-3 group hover:border-slate-400 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0 group-hover:bg-[#0F172A] group-hover:text-white transition-colors">
                        <Award size={18} />
                      </div>
                      <div>
                        <h5 className="font-bold text-sm text-slate-900 leading-snug">{cert.title}</h5>
                        <p className="text-xs text-slate-500">{cert.issuer}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono uppercase font-semibold px-2 py-0.5 rounded-md bg-slate-50 text-slate-600 border border-slate-200/80 shrink-0">
                      {cert.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Activities & Core Strengths */}
            <div className="bg-[#0F172A] text-white rounded-3xl p-7 shadow-lg space-y-6">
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
