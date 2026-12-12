import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { PageRoute } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import { AcademicMonogram } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenCV: () => void;
}

export function Footer({ onNavigate, onOpenCV }: FooterProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <footer className="bg-[#173F35] dark:bg-[#0B1915] text-[#F5F0E6] border-t border-[#26332F] dark:border-[#2C473F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#F5F0E6]/15">
          {/* Column 1: Profile & Institution */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <AcademicMonogram className="w-9 h-9 text-[#F5F0E6] shrink-0" />
              <div>
                <h2 className="font-serif text-xl font-semibold text-[#F5F0E6] leading-tight">
                  {portfolioData.profile.fullName}
                </h2>
                <p className="text-xs text-[#BD8056] mt-0.5">
                  {portfolioData.profile.designation}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#F5F0E6]/80 leading-relaxed max-w-sm">
              {portfolioData.profile.department}
              <br />
              {portfolioData.profile.institution}
            </p>
            <p className="text-xs text-[#F5F0E6]/60 leading-relaxed max-w-sm pt-1">
              {portfolioData.profile.sampleNotice}
            </p>
          </div>

          {/* Column 2: Portfolio Directory */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-base font-semibold text-[#F5F0E6] tracking-wide">
              Academic Dossiers
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              {(
                [
                  { id: 'home', label: 'Overview' },
                  { id: 'about', label: 'About & Profile' },
                  { id: 'leadership', label: 'Leadership' },
                  { id: 'qualifications', label: 'Qualifications' },
                  { id: 'research', label: 'Research' },
                  { id: 'projects', label: 'Projects & Grants' },
                  { id: 'publications', label: 'Publications' },
                  { id: 'patents', label: 'Patents & Books' },
                  { id: 'teaching', label: 'Teaching' },
                  { id: 'mentorship', label: 'Mentorship' },
                  { id: 'awards', label: 'Awards' },
                  { id: 'laboratory', label: 'Laboratory' },
                  { id: 'conferences', label: 'Conferences' },
                  { id: 'activities', label: 'Activities' },
                  { id: 'contact', label: 'Gallery & Contact' },
                ] as { id: PageRoute; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="text-[#F5F0E6]/75 hover:text-[#BD8056] transition-colors text-left py-0.5"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={onOpenCV}
              className="text-xs text-[#BD8056] hover:text-[#F5F0E6] transition-colors text-left font-medium pt-1"
            >
              Open Curriculum Vitae Dossier →
            </button>
          </div>

          {/* Column 3: Contact Placeholders */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-base font-semibold text-[#F5F0E6] tracking-wide">
              Administrative Office
            </h3>
            <div className="space-y-3 text-xs text-[#F5F0E6]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#BD8056] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {portfolioData.contact.officeRoom}
                  <br />
                  <span className="text-[#F5F0E6]/65">
                    {portfolioData.contact.institutionAddress}
                  </span>
                </span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Mail className="w-4 h-4 text-[#BD8056] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${portfolioData.contact.email}`}
                  className="hover:text-[#BD8056] transition-colors break-all"
                >
                  {portfolioData.contact.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] border border-[#F5F0E6]/25 text-[#F5F0E6]/85 hover:border-[#BD8056] hover:text-[#BD8056] transition-colors"
                  aria-label="Copy office email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3 h-3 text-[#BD8056]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#BD8056] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{portfolioData.contact.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#BD8056] shrink-0" aria-hidden="true" />
                <span className="text-[#F5F0E6]/70">{portfolioData.contact.officeHours}</span>
              </div>
            </div>
          </div>

          {/* Column 4: Academic Profiles */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-base font-semibold text-[#F5F0E6] tracking-wide">
              Scholarly Indices
            </h3>
            <ul className="space-y-2.5 text-sm">
              {portfolioData.contact.socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#F5F0E6]/75 hover:text-[#BD8056] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Dedicated Development Credits Band (Text-Only) */}
        <div className="pt-8 pb-6 border-b border-[#F5F0E6]/15">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start md:items-center">
            <div className="md:col-span-5 space-y-1">
              <p className="text-[11px] font-mono font-semibold tracking-[0.16em] uppercase text-[#BD8056]">
                DEVELOPED UNDER
              </p>
              <div>
                <a
                  href="https://www.dypcoei.edu.in/incubation-centre/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 font-serif text-lg sm:text-xl font-semibold text-[#F5F0E6] tracking-wide hover:text-[#BD8056] hover:underline underline-offset-4 decoration-[#BD8056]/80 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BD8056]"
                >
                  <span>DYPCOEI Incubation Center</span>
                  <span
                    aria-hidden="true"
                    className="text-base sm:text-lg text-[#BD8056] transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>
              </div>
            </div>

            <div className="md:col-span-7 md:border-l md:border-[#F5F0E6]/15 md:pl-8 space-y-1.5">
              <p className="text-[11px] font-mono font-semibold tracking-[0.16em] uppercase text-[#BD8056]">
                DEVELOPED BY
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm sm:text-base font-medium text-[#F5F0E6]">
                <span>Parth Shahare</span>
                <span className="text-[#BD8056]/70" aria-hidden="true">
                  |
                </span>
                <span>Sonakshi Nazarkar</span>
                <span className="text-[#BD8056]/70" aria-hidden="true">
                  |
                </span>
                <span>Parineeta Meshram</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#F5F0E6]/65">
          <p>
            © {new Date().getFullYear()} {portfolioData.profile.shortName}. Academic Portfolio &amp;
            Institutional Archive.
          </p>
          <p className="text-[#F5F0E6]/75">
            {portfolioData.profile.institution}
          </p>
        </div>
      </div>
    </footer>
  );
}
