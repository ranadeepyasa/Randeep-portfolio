import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { personalInfo } from '../data/portfolioData';

// Standard email validation regex requiring local-part, @ symbol, domain, and TLD (>= 2 chars)
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates the visitor email address using JavaScript before allowing submission.
 * Returns an inline error string when empty or malformed, or an empty string when valid.
 */
function validateEmailField(emailValue) {
  const trimmedEmail = emailValue.trim();

  if (!trimmedEmail) {
    return 'Please enter your email address.';
  }

  if (!EMAIL_REGEX.test(trimmedEmail)) {
    return 'Please enter a valid email address (for example, name@example.com).';
  }

  return '';
}

export default function Contact() {
  // Controlled form state for visitor name, email, and message
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  // Holds inline validation errors for client-side feedback
  const [errors, setErrors] = useState({ email: '' });
  // Tracks whether valid submission completed
  const [submitted, setSubmitted] = useState(false);

  // Update email value and clear/revalidate any existing inline error message live
  const handleEmailChange = (e) => {
    const nextEmail = e.target.value;
    setFormData((prev) => ({ ...prev, email: nextEmail }));

    if (errors.email) {
      setErrors({ email: validateEmailField(nextEmail) });
    }
  };

  // Validate form inputs before invoking the existing mailto confirmation flow
  const handleSubmit = (e) => {
    e.preventDefault();

    const emailError = validateEmailField(formData.email);
    if (emailError) {
      // Display clear inline error and block submission when email is empty or invalid
      setErrors({ email: emailError });
      setSubmitted(false);
      return;
    }

    // Clear errors and preserve existing submission + mailto workflow
    setErrors({ email: '' });
    setSubmitted(true);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name.trim() || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="portfolio-section relative py-20 lg:py-24 z-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Tag */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-bold text-slate-400">05</span>
          <span className="w-8 h-px bg-slate-300 dark:bg-slate-700"></span>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-slate-400">GET IN TOUCH</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading & Contact Info */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-4xl sm:text-6xl font-extrabold text-[#0F172A] dark:text-slate-50 tracking-tight leading-tight">
              Let's build <br />
              <span className="font-serif italic font-normal text-slate-700 dark:text-amber-300">something together.</span>
            </h2>

            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              Whether you have an upcoming full-stack development project, machine learning research opportunity, or want to connect, my inbox is always open.
            </p>

            <div className="space-y-4 pt-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-3 text-slate-800 dark:text-slate-100 hover:text-black dark:hover:text-amber-300 font-semibold text-base group"
              >
                <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-[#0F172A] dark:group-hover:bg-amber-400 group-hover:text-white dark:group-hover:text-slate-950 transition-colors shrink-0">
                  <Mail size={18} />
                </div>
                <span className="break-all">{personalInfo.email}</span>
              </a>

              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 text-slate-800 dark:text-slate-100 hover:text-black dark:hover:text-amber-300 font-semibold text-base group"
              >
                <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:bg-[#0F172A] dark:group-hover:bg-amber-400 group-hover:text-white dark:group-hover:text-slate-950 transition-colors shrink-0">
                  <Phone size={18} />
                </div>
                <span>{personalInfo.phone}</span>
              </a>

              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300 text-sm">
                <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>
                <span>{personalInfo.location}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-4 pt-6">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-full text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-slate-400 dark:hover:border-amber-400 transition-all shadow-sm"
              >
                <Github size={15} />
                <span>GitHub</span>
                <ArrowUpRight size={12} />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-full text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-slate-400 dark:hover:border-amber-400 transition-all shadow-sm"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form with JS Email Validation */}
          <div className="lg:col-span-6 bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-10 border border-slate-200/90 dark:border-slate-700/80 shadow-xl">
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50 mb-2">Send a Message</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Direct connection to Ranadeep Reddy Yasa. Expect a prompt response.
            </p>

            {submitted ? (
              <div className="p-6 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-2xl text-center space-y-3">
                <CheckCircle2 size={32} className="mx-auto text-emerald-600 dark:text-emerald-400" />
                <h4 className="font-bold text-emerald-900 dark:text-emerald-200 text-base">Message Ready to Send!</h4>
                <p className="text-xs text-emerald-700 dark:text-emerald-300">
                  Your email client has opened with your message to <strong>{personalInfo.email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-3 text-xs font-semibold text-emerald-800 dark:text-emerald-200 underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              /* Use noValidate so custom JavaScript email validation handles error display reliably */
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/80 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#0F172A] dark:focus:ring-amber-400 focus:bg-white dark:focus:bg-slate-800 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleEmailChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="name@company.com"
                    className={`w-full px-4 py-3 rounded-xl border text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 transition-all ${
                      errors.email
                        ? 'border-rose-500 dark:border-rose-400 bg-rose-50/40 dark:bg-rose-950/30 focus:ring-rose-500'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/80 focus:ring-[#0F172A] dark:focus:ring-amber-400 focus:bg-white dark:focus:bg-slate-800'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400"
                    >
                      <AlertCircle size={14} className="shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project, idea, or opportunity..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/80 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#0F172A] dark:focus:ring-amber-400 focus:bg-white dark:focus:bg-slate-800 transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#0F172A] dark:bg-amber-400 hover:bg-slate-800 dark:hover:bg-amber-300 text-white dark:text-slate-950 font-semibold rounded-xl text-sm transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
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
