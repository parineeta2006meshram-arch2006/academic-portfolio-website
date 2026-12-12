import { PageRoute } from '../types/portfolio';

export interface NavSubItem {
  id: PageRoute;
  label: string;
  description: string;
}

export interface NavGroup {
  id: string;
  primaryRoute: PageRoute;
  label: string;
  items: NavSubItem[];
}

export interface PageMeta {
  id: PageRoute;
  title: string;
  breadcrumbParent?: { label: string; route: PageRoute };
  shortLabel: string;
  sectionCode: string;
}

export const NAV_GROUPS: NavGroup[] = [
  {
    id: 'group-home',
    primaryRoute: 'home',
    label: 'HOME',
    items: [
      {
        id: 'home',
        label: 'Home & Executive Overview',
        description: 'Executive summary, credentials & institutional metrics',
      },
      {
        id: 'about',
        label: 'About & Academic Profile',
        description: 'Academic biography, scholarly ethos & concurrent chairs',
      },
      {
        id: 'qualifications',
        label: 'Qualifications & Experience',
        description: 'Doctoral degrees, training & interactive career timeline',
      },
      {
        id: 'awards',
        label: 'Awards & Recognition',
        description: 'Achievement timeline, fellowships & academic honours',
      },
    ],
  },
  {
    id: 'group-leadership',
    primaryRoute: 'leadership',
    label: 'LEADERSHIP',
    items: [
      {
        id: 'leadership',
        label: 'Leadership, Vision & Governance',
        description: 'Strategic 2030 roadmap, vision & statutory committees',
      },
      {
        id: 'activities',
        label: 'Professional Activities',
        description: 'Editorial boards, accreditation audits & institutional service',
      },
    ],
  },
  {
    id: 'group-research',
    primaryRoute: 'research',
    label: 'RESEARCH',
    items: [
      {
        id: 'research',
        label: 'Research & Innovation',
        description: 'Scholarly metrics, innovation pillars & research overview',
      },
      {
        id: 'projects',
        label: 'Projects & Collaborations',
        description: 'Sponsored grants, outcomes & international twin-lab alliances',
      },
      {
        id: 'publications',
        label: 'Publications & Scholarly Work',
        description: 'Searchable archive of journals, proceedings & citations',
      },
      {
        id: 'patents',
        label: 'Patents, Books & IP',
        description: 'Granted patents, monographs & intellectual contributions',
      },
      {
        id: 'laboratory',
        label: 'Laboratory & Facilities',
        description: 'Autonomous systems testbeds & instrumentation specifications',
      },
    ],
  },
  {
    id: 'group-teaching',
    primaryRoute: 'teaching',
    label: 'TEACHING',
    items: [
      {
        id: 'teaching',
        label: 'Teaching & Learning',
        description: 'Pedagogical philosophy, courses taught & syllabi',
      },
      {
        id: 'mentorship',
        label: 'Mentorship & Supervision',
        description: 'Doctoral dissertations, theses & supervision framework',
      },
      {
        id: 'conferences',
        label: 'Conferences & Guest Lectures',
        description: 'Keynotes, workshops & distinguished lecture archive',
      },
    ],
  },
  {
    id: 'group-contact',
    primaryRoute: 'contact',
    label: 'MEDIA & CONTACT',
    items: [
      {
        id: 'contact',
        label: 'Gallery, Media & Contact',
        description: 'Editorial photography archive & office appointment desk',
      },
    ],
  },
];

export const PAGE_META: Record<PageRoute, PageMeta> = {
  home: {
    id: 'home',
    title: 'Home & Executive Overview',
    shortLabel: 'Home',
    sectionCode: 'Section 01',
  },
  about: {
    id: 'about',
    title: 'About & Academic Profile',
    breadcrumbParent: { label: 'Home', route: 'home' },
    shortLabel: 'About & Profile',
    sectionCode: 'Section 02',
  },
  leadership: {
    id: 'leadership',
    title: 'Leadership, Vision & Governance',
    breadcrumbParent: { label: 'Home', route: 'home' },
    shortLabel: 'Leadership & Vision',
    sectionCode: 'Section 03',
  },
  qualifications: {
    id: 'qualifications',
    title: 'Academic Qualifications & Professional Experience',
    breadcrumbParent: { label: 'Home', route: 'home' },
    shortLabel: 'Qualifications',
    sectionCode: 'Section 04',
  },
  research: {
    id: 'research',
    title: 'Research & Innovation',
    breadcrumbParent: { label: 'Home', route: 'home' },
    shortLabel: 'Research Overview',
    sectionCode: 'Section 05',
  },
  projects: {
    id: 'projects',
    title: 'Research Projects & Collaborations',
    breadcrumbParent: { label: 'Research', route: 'research' },
    shortLabel: 'Projects & Grants',
    sectionCode: 'Section 06',
  },
  publications: {
    id: 'publications',
    title: 'Publications & Scholarly Work',
    breadcrumbParent: { label: 'Research', route: 'research' },
    shortLabel: 'Publications',
    sectionCode: 'Section 07',
  },
  patents: {
    id: 'patents',
    title: 'Patents, Books & Intellectual Contributions',
    breadcrumbParent: { label: 'Research', route: 'research' },
    shortLabel: 'Patents & Books',
    sectionCode: 'Section 08',
  },
  teaching: {
    id: 'teaching',
    title: 'Teaching & Learning',
    breadcrumbParent: { label: 'Home', route: 'home' },
    shortLabel: 'Teaching',
    sectionCode: 'Section 09',
  },
  mentorship: {
    id: 'mentorship',
    title: 'Student Mentorship & Research Supervision',
    breadcrumbParent: { label: 'Teaching', route: 'teaching' },
    shortLabel: 'Mentorship',
    sectionCode: 'Section 10',
  },
  awards: {
    id: 'awards',
    title: 'Awards & Recognition',
    breadcrumbParent: { label: 'Home', route: 'home' },
    shortLabel: 'Awards & Honours',
    sectionCode: 'Section 11',
  },
  laboratory: {
    id: 'laboratory',
    title: 'Laboratory & Research Facilities',
    breadcrumbParent: { label: 'Research', route: 'research' },
    shortLabel: 'Laboratory',
    sectionCode: 'Section 12',
  },
  conferences: {
    id: 'conferences',
    title: 'Conferences, Workshops & Guest Lectures',
    breadcrumbParent: { label: 'Teaching', route: 'teaching' },
    shortLabel: 'Conferences & Lectures',
    sectionCode: 'Section 13',
  },
  activities: {
    id: 'activities',
    title: 'Professional Activities & Institutional Contributions',
    breadcrumbParent: { label: 'Leadership', route: 'leadership' },
    shortLabel: 'Professional Activities',
    sectionCode: 'Section 14',
  },
  contact: {
    id: 'contact',
    title: 'Gallery, Media & Contact',
    breadcrumbParent: { label: 'Home', route: 'home' },
    shortLabel: 'Gallery & Contact',
    sectionCode: 'Section 15',
  },
};

export function getGroupForRoute(route: PageRoute): string {
  const found = NAV_GROUPS.find((g) => g.items.some((item) => item.id === route));
  return found ? found.id : 'group-home';
}
