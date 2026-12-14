import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate successful submission and mailto trigger
    setSubmitted(true);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="portfolio-section relative py-20 lg:py-24 z-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-bold text-slate-400">05</span>
          <span className="w-8 h-px bg-slate-300"></span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-600">GET IN TOUCH</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading & Contact Info */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-4xl sm:text-6xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
              Let's build <br />
              <span className="font-serif italic font-normal text-slate-700">something together.</span>
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed font-normal">
              Whether you have an upcoming full-stack development project, machine learning research opportunity, or want to connect, my inbox is always open.
            </p>

            <div className="space-y-4 pt-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-3 text-slate-800 hover:text-black font-semibold text-base group"
              >
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-[#0F172A] group-hover:text-white transition-colors">
                  <Mail size={18} />
                </div>
                <span>{personalInfo.email}</span>
              </a>

              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 text-slate-800 hover:text-black font-semibold text-base group"
              >
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-[#0F172A] group-hover:text-white transition-colors">
                  <Phone size={18} />
                </div>
                <span>{personalInfo.phone}</span>
              </a>

              <div className="flex items-center gap-3 text-slate-600 text-sm">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                  <MapPin size={18} />
                </div>
                <span>{personalInfo.location}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-6">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-300 rounded-full text-xs font-semibold text-slate-800 hover:bg-slate-50 hover:border-slate-400 transition-all shadow-sm"
              >
                <Github size={15} />
                <span>GitHub</span>
                <ArrowUpRight size={12} />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-300 rounded-full text-xs font-semibold text-slate-800 hover:bg-slate-50 hover:border-slate-400 transition-all shadow-sm"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-xl">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Send a Message</h3>
            <p className="text-xs text-slate-500 mb-6">
              Direct connection to Ranadeep Reddy Yasa. Expect a prompt response.
            </p>

            {submitted ? (
              <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
                <CheckCircle2 size={32} className="mx-auto text-emerald-600" />
                <h4 className="font-bold text-emerald-900 text-base">Message Ready to Send!</h4>
                <p className="text-xs text-emerald-700">
                  Your email client has opened with your message to <strong>{personalInfo.email}</strong>.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-3 text-xs font-semibold text-emerald-800 underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F172A] focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F172A] focus:bg-white transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project, idea, or opportunity..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#0F172A] focus:bg-white transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#0F172A] hover:bg-slate-800 text-white font-semibold rounded-xl text-sm transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
