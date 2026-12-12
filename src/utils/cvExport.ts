import { PortfolioData, Publication } from '../types/portfolio';

export function buildBibtex(pub: Publication): string {
  const authorKey = pub.authors.split(',')[0].trim().split(' ').pop()?.toLowerCase() || 'deshmukh';
  const citeKey = `${authorKey}${pub.year}${pub.id.replace(/[^a-z0-9]/gi, '')}`;
  const entryType =
    pub.category === 'Journal'
      ? 'article'
      : pub.category === 'Conference'
        ? 'inproceedings'
        : 'misc';

  const venueField =
    pub.category === 'Journal'
      ? `  journal   = {${pub.venue}},`
      : pub.category === 'Conference'
        ? `  booktitle = {${pub.venue}},`
        : `  publisher = {${pub.venue}},`;

  return `@${entryType}{${citeKey},
  author    = {${pub.authors}},
  title     = {${pub.title}},
${venueField}
  year      = {${pub.year}},
  note      = {${pub.volumeIssue || ''}},
  doi       = {${pub.doi}}
}`;
}

export function downloadTextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadPublicationBrief(pub: Publication): void {
  const content = [
    'SCHOLARLY PUBLICATION RECORD',
    '========================================================================',
    `Title:      ${pub.title}`,
    `Authors:    ${pub.authors}`,
    `Category:   ${pub.category}`,
    `Venue:      ${pub.venue}`,
    `Year:       ${pub.year}`,
    pub.volumeIssue ? `Details:    ${pub.volumeIssue}` : '',
    `DOI:        ${pub.doi}`,
    `Citations:  ${pub.citationsCount} (Sample Record)`,
    '',
    'ABSTRACT',
    '------------------------------------------------------------------------',
    pub.abstract,
    '',
    'BIBTEX CITATION',
    '------------------------------------------------------------------------',
    buildBibtex(pub),
    '',
    'Note: Sample publication dossier exported from structured academic portfolio.',
  ]
    .filter(Boolean)
    .join('\n');

  const safeSlug = pub.id.replace(/[^a-z0-9_-]/gi, '_');
  downloadTextFile(`${safeSlug}_citation_brief.txt`, content);
}

export function downloadFullCV(data: PortfolioData): void {
  const lines: string[] = [
    data.profile.fullName.toUpperCase(),
    data.profile.designation,
    data.profile.department,
    data.profile.institution,
    data.profile.honorific,
    '========================================================================',
    `Notice: ${data.profile.sampleNotice}`,
    '',
    'EXECUTIVE PROFILE',
    '------------------------------------------------------------------------',
    data.profile.executiveBio,
    ...data.profile.extendedBio,
    '',
    'ACADEMIC QUALIFICATIONS',
    '------------------------------------------------------------------------',
    ...data.qualifications.map(
      (q) => `• ${q.year} | ${q.degree} in ${q.discipline} — ${q.institution}${q.note ? ` (${q.note})` : ''}`
    ),
    '',
    'LEADERSHIP & CAREER APPOINTMENTS',
    '------------------------------------------------------------------------',
    ...data.careerTimeline.map(
      (c) => `• ${c.period} | ${c.role}, ${c.institution}\n  ${c.summary}`
    ),
    '',
    'AWARDS & HONOURS',
    '------------------------------------------------------------------------',
    ...data.awards.map(
      (a) => `• ${a.year} | ${a.title} — ${a.conferringBody} (${a.location})`
    ),
    '',
    'GOVERNANCE & STATUTORY COMMITTEES',
    '------------------------------------------------------------------------',
    ...data.leadership.governanceRoles.map(
      (g) => `• ${g.body} — ${g.designation} (${g.tenure})\n  ${g.mandate}`
    ),
    '',
    'PATENTS & BOOKS',
    '------------------------------------------------------------------------',
    ...data.research.patents.map(
      (pt) => `• [Patent ${pt.year}] ${pt.title} (${pt.filingNumber} · ${pt.status})`
    ),
    ...data.research.books.map(
      (bk) => `• [Book ${bk.year}] ${bk.title} (${bk.role}, ${bk.publisher})`
    ),
    '',
    'SELECTED PUBLICATIONS',
    '------------------------------------------------------------------------',
    ...data.research.publications.map(
      (p, i) =>
        `${i + 1}. ${p.authors} (${p.year}). "${p.title}." ${p.venue}${p.volumeIssue ? `, ${p.volumeIssue}` : ''}. DOI: ${p.doi}`
    ),
    '',
    'SPONSORED RESEARCH GRANTS',
    '------------------------------------------------------------------------',
    ...data.research.projects.map(
      (pr) => `• [${pr.status}] ${pr.title} (${pr.duration}) — ${pr.grantAmount} · ${pr.fundingAgency}`
    ),
    '',
    'COURSES TAUGHT',
    '------------------------------------------------------------------------',
    ...data.teaching.courses.map(
      (co) => `• ${co.code}: ${co.title} (${co.level}, ${co.term})`
    ),
    '',
    'PROFESSIONAL ACTIVITIES',
    '------------------------------------------------------------------------',
    ...data.activities.map(
      (ac) => `• ${ac.period} | ${ac.role}, ${ac.organization} (${ac.category})`
    ),
    '',
    'CONTACT INFORMATION',
    '------------------------------------------------------------------------',
    `Office:  ${data.contact.officeRoom}`,
    `Address: ${data.contact.institutionAddress}`,
    `Email:   ${data.contact.email}`,
    `Phone:   ${data.contact.phone}`,
    `Hours:   ${data.contact.officeHours}`,
  ];

  downloadTextFile('Dr_Sanjay_Deshmukh_Academic_CV_Sample.txt', lines.join('\n'));
}
