import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Clock, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import {
  contactDetails,
  DYPCOEI_INCUBATION_CENTRE_URL,
  professorProfile,
} from '../data/professorData';
import { Reveal } from './MotionPrimitives';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactFooterSection() {
  const prefersReduced = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Enquiry Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Research Collaboration');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedAt, setSubmittedAt] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactDetails.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid academic or institutional email address.';
    }
    if (message.trim().length < 15) {
      next.message = 'Please provide a brief message (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setSubmittedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setTopic('Research Collaboration');
    setMessage('');
    setErrors({});
    setSubmittedAt(null);
  };

  return (
    <>
      {/* 8. CONTACT SECTION */}
      <section
        id="contact"
        className="py-20 lg:py-28 bg-[#FFFFFF] dark:bg-[#0E1420] border-b border-[#DFE4EA] dark:border-[#232E45]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Office Coordinates */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#1D4ED8] dark:text-[#60A5FA]">
                08. Contact &amp; Office Hours
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                Connect for Research, Mentorship or Lectures
              </h2>
              <p className="mt-3 text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                Students, prospective doctoral scholars, and academic collaborators may reach the
                faculty office directly or submit an enquiry below.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#F8F9FA] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45] space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                    {contactDetails.officeRoom}
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">
                    {contactDetails.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div className="space-y-2">
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="font-medium text-[#0F172A] dark:text-[#F1F5F9] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] break-all transition-colors"
                  >
                    {contactDetails.email}
                  </a>
                  <div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#DFE4EA] dark:border-[#232E45] bg-[#FFFFFF] dark:bg-[#182032] text-[#0F172A] dark:text-[#F1F5F9] hover:border-[#1D4ED8] dark:hover:border-[#60A5FA] transition-colors"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" />
                          <span>Email Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-[#334155] dark:text-[#CBD5E1]">
                <Phone
                  className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0"
                  aria-hidden="true"
                />
                <span className="tabular-nums">{contactDetails.phone}</span>
              </div>

              <div className="flex items-start gap-3 text-[#334155] dark:text-[#CBD5E1]">
                <Clock
                  className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-xs leading-relaxed">{contactDetails.officeHours}</span>
              </div>
            </div>
          </Reveal>

          {/* Validated Enquiry Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#F8F9FA] dark:bg-[#121826] border border-[#DFE4EA] dark:border-[#232E45]">
              {submittedAt ? (
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4 py-4"
                >
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA]">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Enquiry Prepared · {submittedAt}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                    Thank you, {name.trim()}
                  </h3>
                  <p className="text-sm text-[#334155] dark:text-[#CBD5E1] leading-relaxed">
                    Your enquiry regarding <strong>{topic}</strong> has been validated and prepared
                    for dispatch. You can send it directly through your default mail client or submit
                    another note.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={`mailto:${contactDetails.email}?subject=${encodeURIComponent(
                        `[${topic}] Academic Enquiry from ${name.trim()}`
                      )}&body=${encodeURIComponent(
                        `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
                      )}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D4ED8] dark:bg-[#3B82F6] text-white text-xs font-semibold hover:bg-[#1E40AF]"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-5 py-2.5 rounded-xl border border-[#DFE4EA] dark:border-[#232E45] text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9] hover:border-[#1D4ED8]"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                      Academic Enquiry Form
                    </h3>
                    <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">
                      All required fields are validated before preparing your correspondence.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="enq-name"
                        className="block text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enq-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Dr. / Student Full Name"
                        aria-invalid={Boolean(errors.name)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#0B0F17] border border-[#DFE4EA] dark:border-[#232E45] text-sm text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D4ED8] dark:focus:border-[#60A5FA]"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enq-email"
                        className="block text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="enq-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="name@institution.edu"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#0B0F17] border border-[#DFE4EA] dark:border-[#232E45] text-sm text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D4ED8] dark:focus:border-[#60A5FA]"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enq-topic"
                      className="block text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9] mb-1.5"
                    >
                      Enquiry Topic
                    </label>
                    <select
                      id="enq-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#0B0F17] border border-[#DFE4EA] dark:border-[#232E45] text-sm text-[#0F172A] dark:text-[#F1F5F9] focus:outline-none focus:border-[#1D4ED8] dark:focus:border-[#60A5FA]"
                    >
                      <option>Research Collaboration</option>
                      <option>Doctoral / Thesis Supervision</option>
                      <option>Coursework &amp; Student Consultation</option>
                      <option>Invited Lecture / Symposium</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enq-msg"
                      className="block text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9] mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="enq-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Outline your question, research area, or consultation request..."
                      aria-invalid={Boolean(errors.message)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#0B0F17] border border-[#DFE4EA] dark:border-[#232E45] text-sm text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D4ED8] dark:focus:border-[#60A5FA]"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1D4ED8] dark:bg-[#3B82F6] text-white text-xs font-semibold hover:bg-[#1E40AF] dark:hover:bg-[#60A5FA] dark:hover:text-[#0B0F17] transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Send Academic Enquiry</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="bg-[#0F172A] dark:bg-[#070A10] text-[#F1F5F9] border-t border-[#1E293B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/12 items-start md:items-center">
            <div className="md:col-span-7 space-y-2">
              <p className="font-serif text-xl font-semibold text-white">
                {professorProfile.fullName}
              </p>
              <p className="text-xs text-[#93C5FD]">{professorProfile.designation}</p>
              <p className="text-xs text-[#94A3B8] leading-relaxed max-w-md pt-1">
                {professorProfile.department} · {professorProfile.institution}
              </p>
            </div>

            <div className="md:col-span-5 md:text-right">
              <a
                href={DYPCOEI_INCUBATION_CENTRE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#93C5FD] hover:underline underline-offset-4 transition-colors"
              >
                <span>Designed by Incubation Center, DYPCOEI</span>
                <span
                  aria-hidden="true"
                  className="text-[#93C5FD] transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#94A3B8]">
            <p>
              © {new Date().getFullYear()} {professorProfile.fullName}. Sample Academic Portfolio.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <a href="#about" className="hover:text-white transition-colors">
                About
              </a>
              <a href="#research" className="hover:text-white transition-colors">
                Publications
              </a>
              <a href="#students" className="hover:text-white transition-colors">
                Student Corner
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
