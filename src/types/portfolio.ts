export type PageRoute =
  | 'home'
  | 'about'
  | 'leadership'
  | 'qualifications'
  | 'research'
  | 'projects'
  | 'publications'
  | 'patents'
  | 'teaching'
  | 'mentorship'
  | 'awards'
  | 'laboratory'
  | 'conferences'
  | 'activities'
  | 'contact';

export interface Qualification {
  id: string;
  degree: string;
  discipline: string;
  institution: string;
  year: string;
  note?: string;
  thesisTitle?: string;
}

export interface StatMetric {
  id: string;
  numericValue?: number;
  suffix?: string;
  prefix?: string;
  displayText?: string;
  label: string;
  context: string;
}

export interface CareerMilestone {
  id: string;
  period: string;
  yearStart: number;
  role: string;
  department: string;
  institution: string;
  location: string;
  summary: string;
  responsibilities: string[];
  highlight?: string;
}

export interface RecentHighlight {
  id: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  targetPage: PageRoute;
  actionLabel: string;
}

export interface StrategicInitiative {
  id: string;
  pillarCode: string;
  title: string;
  horizon: string;
  summary: string;
  deliverables: string[];
  outcomeMetric: string;
}

export interface GovernanceRole {
  id: string;
  body: string;
  designation: string;
  tenure: string;
  mandate: string;
}

export interface InstitutionalMilestone {
  id: string;
  year: string;
  title: string;
  category: string;
  description: string;
}

export type PublicationCategory = 'Journal' | 'Conference' | 'Patent & Monograph';

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  category: PublicationCategory;
  volumeIssue?: string;
  doi: string;
  externalUrl: string;
  abstract: string;
  keywords: string[];
  citationsCount: number;
}

export interface ResearchProject {
  id: string;
  title: string;
  fundingAgency: string;
  role: string;
  grantAmount: string;
  duration: string;
  status: 'Active' | 'Completed';
  domain: string;
  collaborators: string;
  summary: string;
  outcomes: string[];
}

export interface PatentItem {
  id: string;
  title: string;
  inventors: string;
  filingNumber: string;
  year: string;
  status: 'Granted (Sample)' | 'Published (Sample)' | 'Under Examination (Sample)';
  jurisdiction: string;
  abstract: string;
  claimSummary: string;
}

export interface BookMonograph {
  id: string;
  title: string;
  role: 'Sole Author' | 'Co-Author' | 'Volume Editor';
  publisher: string;
  year: string;
  isbn: string;
  pages: string;
  summary: string;
  chapters: string[];
}

export interface LabFacility {
  name: string;
  subtitle: string;
  established: string;
  location: string;
  areaSqFt: string;
  description: string;
  image: string;
  imageCaption: string;
  focusAreas: {
    title: string;
    description: string;
  }[];
  equipmentHighlights: {
    name: string;
    specification: string;
    purpose: string;
  }[];
  labPolicies: string[];
}

export interface CourseItem {
  id: string;
  code: string;
  title: string;
  level: 'Undergraduate' | 'Postgraduate & Doctoral';
  term: string;
  credits: string;
  description: string;
  syllabusTopics: string[];
  assessmentModel: string;
}

export interface MentoredScholar {
  id: string;
  scholarName: string;
  program: 'Ph.D. Dissertation' | 'M.Tech. Thesis' | 'Undergraduate Honors';
  year: string;
  thesisTitle: string;
  researchArea: string;
  outcome: string;
}

export interface AwardRecognition {
  id: string;
  year: string;
  title: string;
  conferringBody: string;
  category: 'Institutional' | 'Research Excellence' | 'Pedagogy & Mentorship' | 'Fellowship';
  location: string;
  citation: string;
}

export interface AcademicEvent {
  id: string;
  date: string;
  year: number;
  type: 'Keynote Address' | 'Invited Workshop' | 'Conference Chair' | 'Guest Lecture';
  title: string;
  venue: string;
  audience: string;
  summary: string;
}

export interface ProfessionalActivity {
  id: string;
  category: 'Editorial Service' | 'Accreditation & Policy' | 'Technical Societies' | 'Community & Industry';
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface GalleryMediaItem {
  id: string;
  title: string;
  category: 'Campus & Governance' | 'Research & Lab' | 'Teaching & Symposia';
  date: string;
  location: string;
  caption: string;
  image: string;
  aspect: 'portrait' | 'landscape' | 'wide';
}

export interface ContactDetails {
  officeTitle: string;
  officeRoom: string;
  institutionAddress: string;
  email: string;
  phone: string;
  officeHours: string;
  socialLinks: {
    label: string;
    url: string;
  }[];
}

export interface PortfolioData {
  profile: {
    fullName: string;
    shortName: string;
    honorific: string;
    designation: string;
    department: string;
    institution: string;
    tagline: string;
    executiveBio: string;
    extendedBio: string[];
    academicValues: { title: string; description: string }[];
    portraitImage: string;
    portraitCaption: string;
    campusImage: string;
    campusCaption: string;
    sampleNotice: string;
  };
  homeMetrics: StatMetric[];
  qualifications: Qualification[];
  certificationsAndTraining: { year: string; title: string; provider: string }[];
  currentChairs: { title: string; organization: string; since: string }[];
  careerTimeline: CareerMilestone[];
  recentHighlights: RecentHighlight[];
  leadership: {
    philosophyQuote: string;
    philosophyAttribution: string;
    visionTitle: string;
    visionBody: string;
    missionTitle: string;
    missionBody: string;
    convocationImage: string;
    convocationCaption: string;
    initiatives: StrategicInitiative[];
    governanceRoles: GovernanceRole[];
    institutionalMilestones: InstitutionalMilestone[];
  };
  research: {
    metrics: StatMetric[];
    innovationPillars: { code: string; title: string; summary: string; metric: string }[];
    laboratory: LabFacility;
    publications: Publication[];
    patents: PatentItem[];
    books: BookMonograph[];
    projects: ResearchProject[];
    collaborations: { institution: string; country: string; focus: string; since: string }[];
  };
  teaching: {
    philosophyHeadline: string;
    philosophyParagraphs: string[];
    mentorshipImage: string;
    mentorshipCaption: string;
    symposiumImage: string;
    symposiumCaption: string;
    pedagogicalPillars: { title: string; summary: string }[];
    courses: CourseItem[];
    scholars: MentoredScholar[];
    supervisionFramework: { step: string; title: string; detail: string }[];
    events: AcademicEvent[];
    gallery: GalleryMediaItem[];
  };
  awards: AwardRecognition[];
  activities: ProfessionalActivity[];
  contact: ContactDetails;
}
