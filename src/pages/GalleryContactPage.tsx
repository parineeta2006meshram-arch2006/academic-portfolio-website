import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Download,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Send,
} from 'lucide-react';
import { GalleryMediaItem, PageRoute } from '../types/portfolio';
import { portfolioData } from '../data/portfolioData';
import { downloadTextFile } from '../utils/cvExport';
import { Reveal } from '../components/MotionPrimitives';
import { GalleryLightboxModal, PageCrossLinks, PageHeader } from '../components/PageShell';

type GalleryFilter = 'All' | GalleryMediaItem['category'];

const GALLERY_CATEGORIES: GalleryFilter[] = [
  'All',
  'Campus & Governance',
  'Research & Lab',
  'Teaching & Symposia',
];

interface GalleryContactPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function GalleryContactPage({ onNavigate }: GalleryContactPageProps) {
  const prefersReduced = useReducedMotion();
  const { teaching, contact, profile } = portfolioData;

  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Interactive Inquiry Form State
  const [senderName, setSenderName] = useState('');
  const [senderAffiliation, setSenderAffiliation] = useState('');
  const [inquiryCategory, setInquiryCategory] = useState('Academic & Research Collaboration');
  const [selectedSlot, setSelectedSlot] = useState('Thursday · 16:00 – 17:00 IST');
  const [messageBody, setMessageBody] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<string | null>(null);

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'All') return teaching.gallery;
    return teaching.gallery.filter((g) => g.category === galleryFilter);
  }, [teaching.gallery, galleryFilter]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !messageBody.trim()) return;
    const summary = [
      'ACADEMIC INQUIRY RECORD (SAMPLE PORTFOLIO)',
      '------------------------------------------------------------',
      `Recipient:      ${profile.fullName}`,
      `Category:       ${inquiryCategory}`,
      `Preferred Slot: ${selectedSlot}`,
      `From:           ${senderName.trim()}${senderAffiliation.trim() ? ` (${senderAffiliation.trim()})` : ''}`,
      `Generated:      ${new Date().toLocaleString()}`,
      '',
      'Message:',
      messageBody.trim(),
    ].join('\n');
    setSubmittedRecord(summary);
  };

  return (
    <div>
      <PageHeader
        route="contact"
        headline="Gallery, Media & Contact"
        lead="Editorial masonry photography across institutional governance, research laboratories, and academic symposia—paired with administrative office contact and inquiry workflows."
        onNavigate={onNavigate}
      />

      {/* EDITORIAL MASONRY GALLERY */}
      <section className="py-16 lg:py-24 border-b border-[#D8D0C2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630]">
                01. Editorial Masonry Archive
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35]">
                Campus, Laboratory &amp; Symposium Photography
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1.5 p-1 bg-[#EDE6D8] border border-[#D8D0C2]"
              role="tablist"
              aria-label="Filter media gallery"
            >
              {GALLERY_CATEGORIES.map((cat) => {
                const active = galleryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setGalleryFilter(cat);
                      setLightboxIndex(null);
                    }}
                    className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#173F35] text-[#F5F0E6]'
                        : 'text-[#26332F]/80 hover:text-[#173F35]'
                    }`}
                  >
                    {cat === 'All' ? 'All Media' : cat}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Editorial Masonry / Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-auto">
            {filteredGallery.map((item, idx) => {
              const spanClass =
                item.aspect === 'wide'
                  ? 'md:col-span-7'
                  : item.aspect === 'portrait'
                    ? 'md:col-span-5'
                    : 'md:col-span-6';
              const aspectBox =
                item.aspect === 'wide'
                  ? 'aspect-[16/9]'
                  : item.aspect === 'portrait'
                    ? 'aspect-[4/3]'
                    : 'aspect-[4/3]';

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  layout={!prefersReduced}
                  onClick={() => setLightboxIndex(idx)}
                  className={`${spanClass} group text-left bg-[#EDE6D8] border border-[#D8D0C2] hover:border-[#BD8056] transition-colors flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173F35]`}
                >
                  <div className={`relative w-full ${aspectBox} overflow-hidden bg-[#D8D0C2]`}>
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#173F35]/0 group-hover:bg-[#173F35]/25 transition-colors flex items-end justify-end p-3">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#173F35]/90 text-[#F5F0E6] text-[11px] font-medium">
                        <Maximize2 className="w-3 h-3 text-[#BD8056]" aria-hidden="true" />
                        <span>Open Lightbox</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-[#8E5630]">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.date}</span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#173F35] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#26332F]/75">{item.location}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT DESK & INTERACTIVE INQUIRY COMPOSER */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Office Details */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630]">
                02. Administrative Office
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#173F35]">
                Contact &amp; Appointment Desk
              </h2>
            </div>

            <div className="p-6 sm:p-8 bg-[#EDE6D8] border border-[#D8D0C2] space-y-5 text-sm text-[#26332F]/90">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#8E5630] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#173F35]">{contact.officeRoom}</p>
                  <p className="text-xs text-[#26332F]/75 mt-1 leading-relaxed">
                    {contact.institutionAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#8E5630] shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-2">
                  <a
                    href={`mailto:${contact.email}`}
                    className="font-medium text-[#173F35] hover:text-[#8E5630] break-all transition-colors"
                  >
                    {contact.email}
                  </a>
                  <div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#D8D0C2] bg-[#F5F0E6] text-[#173F35] hover:border-[#BD8056] transition-colors"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#8E5630]" />
                          <span>Email Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Office Email</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#8E5630] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{contact.phone}</span>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#8E5630] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-xs text-[#26332F]/80">{contact.officeHours}</span>
              </div>

              <div className="pt-4 border-t border-[#D8D0C2] space-y-2">
                <p className="text-xs font-medium uppercase tracking-wider text-[#8E5630]">
                  Academic Profiles
                </p>
                <div className="flex flex-wrap gap-4">
                  {contact.socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#173F35] hover:text-[#8E5630] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Inquiry Composer */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="p-6 sm:p-8 bg-[#F5F0E6] border border-[#D8D0C2] space-y-6">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5630]">
                  03. Correspondence
                </p>
                <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#173F35]">
                  Prepare Academic or Speaking Inquiry
                </h3>
                <p className="mt-1 text-xs text-[#26332F]/75">
                  Compose a structured inquiry brief to send via your email client or download as a
                  formatted dossier note.
                </p>
              </div>

              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-medium text-[#173F35] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Dr. / Prof. / Candidate Name"
                      className="w-full px-3.5 py-2.5 bg-[#EDE6D8]/55 border border-[#D8D0C2] text-sm text-[#173F35] focus:outline-none focus:border-[#173F35]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-org"
                      className="block text-xs font-medium text-[#173F35] mb-1.5"
                    >
                      Institution / Organization
                    </label>
                    <input
                      id="inq-org"
                      type="text"
                      value={senderAffiliation}
                      onChange={(e) => setSenderAffiliation(e.target.value)}
                      placeholder="University, Lab, or Organization"
                      className="w-full px-3.5 py-2.5 bg-[#EDE6D8]/55 border border-[#D8D0C2] text-sm text-[#173F35] focus:outline-none focus:border-[#173F35]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-cat"
                    className="block text-xs font-medium text-[#173F35] mb-1.5"
                  >
                    Inquiry Category
                  </label>
                  <select
                    id="inq-cat"
                    value={inquiryCategory}
                    onChange={(e) => setInquiryCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#EDE6D8]/55 border border-[#D8D0C2] text-sm text-[#173F35] focus:outline-none focus:border-[#173F35]"
                  >
                    <option>Academic &amp; Research Collaboration</option>
                    <option>Keynote / Guest Lecture Invitation</option>
                    <option>Doctoral / Postgraduate Supervision</option>
                    <option>Accreditation &amp; Governance Advisory</option>
                  </select>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#173F35] mb-1.5">
                    Preferred Office Consultation Window (Sample Slots)
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      'Monday · 11:00 – 12:00 IST',
                      'Wednesday · 11:30 – 12:30 IST',
                      'Thursday · 16:00 – 17:00 IST',
                    ].map((slot) => {
                      const active = selectedSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`px-3 py-2 text-left text-xs border transition-colors ${
                            active
                              ? 'bg-[#173F35] text-[#F5F0E6] border-[#173F35]'
                              : 'bg-[#EDE6D8]/55 text-[#26332F] border-[#D8D0C2] hover:border-[#BD8056]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-msg"
                    className="block text-xs font-medium text-[#173F35] mb-1.5"
                  >
                    Inquiry Brief *
                  </label>
                  <textarea
                    id="inq-msg"
                    required
                    rows={4}
                    value={messageBody}
                    onChange={(e) => setMessageBody(e.target.value)}
                    placeholder="Outline proposed research topic, lecture dates, or academic agenda..."
                    className="w-full px-3.5 py-2.5 bg-[#EDE6D8]/55 border border-[#D8D0C2] text-sm text-[#173F35] focus:outline-none focus:border-[#173F35]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#173F35] text-[#F5F0E6] text-xs font-medium hover:bg-[#26332F] transition-colors"
                  >
                    <Send className="w-3.5 h-3.5 text-[#BD8056]" aria-hidden="true" />
                    <span>Prepare Inquiry Brief</span>
                  </button>
                </div>
              </form>

              {submittedRecord && (
                <div className="p-5 bg-[#EDE6D8] border border-[#BD8056] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#173F35]">
                      Inquiry Brief Prepared
                    </p>
                    <span className="text-[11px] text-[#8E5630]">Ready to Send or Archive</span>
                  </div>
                  <pre className="text-xs font-mono text-[#26332F]/85 whitespace-pre-wrap leading-relaxed">
                    {submittedRecord}
                  </pre>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={`mailto:${contact.email}?subject=${encodeURIComponent(
                        `[${inquiryCategory}] Inquiry from ${senderName}`
                      )}&body=${encodeURIComponent(submittedRecord)}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#173F35] text-[#F5F0E6] text-xs font-medium"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#BD8056]" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        downloadTextFile('Academic_Inquiry_Brief.txt', submittedRecord)
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#173F35] text-[#173F35] text-xs font-medium hover:bg-[#F5F0E6]"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download Brief (.txt)</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <PageCrossLinks
        onNavigate={onNavigate}
        links={[
          {
            route: 'home',
            kicker: 'Overview',
            title: 'Home & Executive Overview',
            description: 'Return to the primary executive summary and academic profile.',
          },
          {
            route: 'conferences',
            kicker: 'Lectures',
            title: 'Conferences, Workshops & Lectures',
            description: 'Review past keynote addresses and workshop engagements.',
          },
          {
            route: 'leadership',
            kicker: 'Governance',
            title: 'Leadership, Vision & Governance',
            description: 'Inspect institutional vision 2030 and governance responsibilities.',
          },
        ]}
      />

      <GalleryLightboxModal
        items={filteredGallery}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
