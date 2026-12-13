export type ThemeMode = 'light' | 'dark';

export interface AcademicMetric {
  id: string;
  numericValue: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
}

export interface QualificationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  year: string;
  distinction?: string;
}

export interface SpecializationDomain {
  id: string;
  code: string;
  title: string;
  summary: string;
  focusTopics: string[];
  impactMetric: string;
}

export interface CourseItem {
  id: string;
  code: string;
  level: 'Undergraduate' | 'Postgraduate';
  title: string;
  credits: string;
  semester: string;
  overview: string;
  modules: string[];
}

export interface TeachingPillar {
  id: string;
  step: string;
  title: string;
  statement: string;
  practice: string;
}

export interface PublicationItem {
  id: string;
  year: number;
  type: 'Journal' | 'Conference' | 'Monograph';
  title: string;
  authors: string;
  venue: string;
  citations: number;
  doi: string;
  abstract: string;
  bibtex: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  category: 'Appointment' | 'Award' | 'Milestone';
  title: string;
  organization: string;
  location: string;
  summary: string;
}

export interface CourseResource {
  id: string;
  courseCode: string;
  title: string;
  format: string;
  updated: string;
  summary: string;
  downloadText: string;
  filename: string;
}

export interface AnnouncementItem {
  id: string;
  date: string;
  audience: string;
  title: string;
  detail: string;
}

export interface UsefulLink {
  label: string;
  description: string;
  url: string;
}
