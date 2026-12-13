import portraitImg from '../assets/images/prof_meera_portrait.webp';
import labImg from '../assets/images/compute_photonics_lab.webp';
import colloquiumImg from '../assets/images/graduate_colloquium_scene.webp';
import {
  AcademicMetric,
  AnnouncementItem,
  CourseItem,
  CourseResource,
  PublicationItem,
  QualificationItem,
  SpecializationDomain,
  TeachingPillar,
  TimelineEntry,
  UsefulLink,
} from '../types/portfolio';

/**
 * Official URL for the DYPCOEI Incubation Center credit link.
 */
export const DYPCOEI_INCUBATION_CENTRE_URL = 'https://www.dypcoei.edu.in/incubation-centre/';

export const professorProfile = {
  fullName: 'Prof. (Dr.) Meera N. Kulkarni',
  shortName: 'Dr. Meera Kulkarni',
  designation: 'Professor & Chair, Intelligent Computing & Photonics',
  department: 'Department of Computer Science & Intelligent Engineering',
  institution: 'Sample Institute of Technology & Research (Demonstration)',
  tagline:
    'Advancing optical-edge inference, verifiable autonomous control, and human-centered engineering pedagogy.',
  heroIntro:
    'Educator, systems researcher, and doctoral advisor exploring the intersection of photonic hardware accelerators and resilient autonomous intelligence. Dedicated to mentoring curious engineers from first mathematical principles to published discovery.',
  portraitImage: portraitImg,
  portraitCaption: 'Prof. (Dr.) Meera N. Kulkarni — Faculty Study & Research Library (Sample Portrait)',
  labImage: labImg,
  labCaption: 'Optical-Edge & Autonomous Systems Instrumentation Studio (Sample Facility)',
  colloquiumImage: colloquiumImg,
  colloquiumCaption: 'Weekly Graduate Colloquium & Fracture/Systems Theory Seminar (Sample Scene)',
  biography: [
    'Dr. Meera N. Kulkarni serves as Professor of Intelligent Computing and Chair of the Computational Photonics & Edge Autonomy Group. Across eighteen years of university teaching and laboratory leadership, her scholarship has centered on low-energy optical matrix processors and formally verified control loops for safety-critical robotics.',
    'Before assuming the departmental chair, she led multi-institutional research consortia on deterministic sensor fusion and co-designed an undergraduate curriculum weaving linear systems, silicon photonics, and engineering ethics into hands-on studio practicums.',
    'Demonstration Notice: All academic credentials, publication entries, grant figures, and course materials shown in this portfolio represent curated sample demonstration records designed for single-faculty showcase.',
  ],
  qualifications: [
    {
      id: 'q-phd',
      degree: 'Doctor of Philosophy (Ph.D.)',
      field: 'Optical Computing & Embedded Control Architecture',
      institution: 'Sample National Institute of Science & Technology',
      year: '2011',
      distinction: 'Doctoral Research Medal · Best Dissertation (Sample)',
    },
    {
      id: 'q-mtech',
      degree: 'Master of Technology (M.Tech.)',
      field: 'Computer Systems & Signal Processing',
      institution: 'Sample College of Engineering & Applied Sciences',
      year: '2007',
      distinction: 'First Rank in Cohort (Sample)',
    },
    {
      id: 'q-be',
      degree: 'Bachelor of Engineering (B.E.)',
      field: 'Electronics & Computer Engineering',
      institution: 'Sample University Faculty of Engineering',
      year: '2005',
      distinction: 'Honours with Academic Distinction (Sample)',
    },
  ] as QualificationItem[],
};

export const heroMetrics: AcademicMetric[] = [
  {
    id: 'm-exp',
    numericValue: 18,
    suffix: '+',
    label: 'Years in Academia',
    detail: 'University instruction, lab direction & senate committees (Sample)',
  },
  {
    id: 'm-pubs',
    numericValue: 115,
    suffix: '+',
    label: 'Scholarly Works',
    detail: 'Peer-reviewed journals, conferences & technical chapters (Sample)',
  },
  {
    id: 'm-phd',
    numericValue: 14,
    label: 'Doctoral Scholars',
    detail: 'Awarded & active Ph.D. dissertations supervised (Sample)',
  },
  {
    id: 'm-grants',
    numericValue: 32,
    prefix: '₹',
    suffix: ' Cr',
    label: 'Research Funding',
    detail: 'Cumulative national & industry laboratory grants (Sample)',
  },
];

export const specializationDomains: SpecializationDomain[] = [
  {
    id: 'sp-photonics',
    code: '01',
    title: 'Computational Photonics',
    summary:
      'Silicon-nitride waveguided matrix multipliers enabling sub-nanosecond edge inference with minimal thermal dissipation.',
    focusTopics: [
      'Mach-Zehnder interferometric meshes',
      'Co-packaged optical interconnects',
      'Thermal drift calibration algorithms',
    ],
    impactMetric: '4.8× energy-delay efficiency over baseline CMOS (Sample)',
  },
  {
    id: 'sp-autonomy',
    code: '02',
    title: 'Verifiable Edge Autonomy',
    summary:
      'Runtime safety shields and bounded-latency consensus protocols for aerial, ground, and collaborative laboratory robotics.',
    focusTopics: [
      'Control barrier certificates',
      'Deterministic sensor fusion',
      'Partition-resilient swarm telemetry',
    ],
    impactMetric: '100% invariant compliance under 12ms fault injection (Sample)',
  },
  {
    id: 'sp-hardware',
    code: '03',
    title: 'Neuromorphic & Embedded Systems',
    summary:
      'Event-driven mixed-signal architectures tailored for ultra-low-power environmental monitoring and biomedical instrumentation.',
    focusTopics: [
      'Asynchronous spike-timing pipelines',
      'RISC-V custom vector extensions',
      'Hardware-in-the-loop verification',
    ],
    impactMetric: '19 mW continuous acoustic inference envelope (Sample)',
  },
  {
    id: 'sp-ethics',
    code: '04',
    title: 'Reproducible Systems Pedagogy',
    summary:
      'Open benchmark repositories and transparent verification suites bridging graduate discovery and undergraduate engineering studios.',
    focusTopics: [
      'Artifact evaluation checklists',
      'Primary-source seminar design',
      'Interdisciplinary ethics rubrics',
    ],
    impactMetric: '42 open-source lab kits adopted by cohorts (Sample)',
  },
];

export const coursesTaught: CourseItem[] = [
  {
    id: 'cs-304',
    code: 'CS 304',
    level: 'Undergraduate',
    title: 'Computer Architecture & Hardware-Software Co-Design',
    credits: '4 Credits',
    semester: 'Autumn Term',
    overview:
      'Bridges instruction-set architecture, memory hierarchy modeling, pipelined RISC-V cores, and FPGA laboratory prototyping.',
    modules: [
      'Superscalar pipelines, hazard resolution & branch prediction',
      'Cache coherence protocols and virtual memory translation',
      'Vector accelerators and roofline performance profiling',
    ],
  },
  {
    id: 'cs-412',
    code: 'CS 412',
    level: 'Undergraduate',
    title: 'Embedded Real-Time & Cyber-Physical Systems',
    credits: '4 Credits',
    semester: 'Spring Term',
    overview:
      'Focuses on deterministic scheduling, sensor-actuator feedback stability, and formal timing verification on physical testbeds.',
    modules: [
      'Rate-monotonic and earliest-deadline-first scheduling theory',
      'CAN-FD, Time-Sensitive Networking & low-jitter interrupts',
      'Control barrier safety envelopes for mobile manipulators',
    ],
  },
  {
    id: 'cs-608',
    code: 'CS 608',
    level: 'Postgraduate',
    title: 'Optical & Neuromorphic Computing Architectures',
    credits: '3 Credits',
    semester: 'Autumn Term',
    overview:
      'Graduate seminar examining photonic tensor cores, analog calibration limits, and non-von-Neumann memory fabrics.',
    modules: [
      'Waveguide dispersion, phase shifters & photonic dot-product arrays',
      'Quantization-aware training under analog thermal noise',
      'Hybrid optoelectronic packaging & benchmarking methodology',
    ],
  },
  {
    id: 'cs-715',
    code: 'CS 715',
    level: 'Postgraduate',
    title: 'Doctoral Colloquium in Verifiable Autonomy',
    credits: '3 Credits',
    semester: 'Spring Term',
    overview:
      'Research studio guiding doctoral and master thesis scholars through formal proofs, artifact reproducibility, and peer critique.',
    modules: [
      'Deconstructing landmark papers from first mathematical principles',
      'Designing ablations, telemetry harnesses & fault benchmarks',
      'Scholarly manuscript architecture and peer-review defense',
    ],
  },
];

export const teachingPhilosophy = {
  quote:
    'True engineering fluency begins the moment a student stops memorizing frameworks and starts questioning why a system behaves the way it does under physical constraints.',
  summary:
    'Every course in my studio is built around active inquiry, tangible hardware observation, and intellectual generosity—treating classrooms as collaborative research ateliers.',
  pillars: [
    {
      id: 'tp-1',
      step: '01',
      title: 'First-Principles Intuition',
      statement: 'Derive behavior from physics, logic, and complexity bounds before touching high-level abstractions.',
      practice: 'Students build minimal working kernels and optical simulations from scratch before adopting production toolchains.',
    },
    {
      id: 'tp-2',
      step: '02',
      title: 'Studio-Paired Inquiry',
      statement: 'Every mathematical theorem meets an oscilloscope, logic analyzer, or trace profiler the very same week.',
      practice: 'Weekly 3-hour open lab clinics where failure modes are debugged collaboratively in small cohorts.',
    },
    {
      id: 'tp-3',
      step: '03',
      title: 'Primary Literature Dialogue',
      statement: 'Engage directly with classic and frontier research monographs rather than passive slide summaries.',
      practice: 'Guided seminar roundtables where students present, critique, and replicate landmark methodologies.',
    },
    {
      id: 'tp-4',
      step: '04',
      title: 'Ethical & Societal Accountability',
      statement: 'Technical correctness is incomplete without examining safety margins, energy footprint, and human impact.',
      practice: 'Every capstone project submits a formal failure-mode and environmental impact appendix.',
    },
  ] as TeachingPillar[],
};

export const citationTrajectory = [
  { year: '2020', count: 1420 },
  { year: '2021', count: 1980 },
  { year: '2022', count: 2640 },
  { year: '2023', count: 3410 },
  { year: '2024', count: 4290 },
  { year: '2025', count: 5180 },
];

export const publicationsList: PublicationItem[] = [
  {
    id: 'pub-2025-1',
    year: 2025,
    type: 'Journal',
    title: 'Thermally Resilient Interferometric Tensor Meshes for Sub-Millisecond Edge Vision',
    authors: 'M. N. Kulkarni, R. Venkataraman, S. Chatterjee',
    venue: 'IEEE Transactions on Photonic & Neuromorphic Computing (Sample)',
    citations: 64,
    doi: '10.0000/tpnc.2025.10482',
    abstract:
      'Introduces a closed-loop phase-drift compensation scheme across silicon-nitride optical meshes, maintaining 98.4% inference fidelity across 35°C ambient swings.',
    bibtex: `@article{kulkarni2025thermally,
  title={Thermally Resilient Interferometric Tensor Meshes for Sub-Millisecond Edge Vision},
  author={Kulkarni, Meera N. and Venkataraman, R. and Chatterjee, S.},
  journal={IEEE Transactions on Photonic & Neuromorphic Computing},
  year={2025}
}`,
  },
  {
    id: 'pub-2024-1',
    year: 2024,
    type: 'Conference',
    title: 'Runtime Control Barrier Shields for Partitioned Autonomous Micro-Swarms',
    authors: 'M. N. Kulkarni, A. Deshmukh, P. Nair',
    venue: 'International Conference on Cyber-Physical Systems (ICCPS Sample)',
    citations: 92,
    doi: '10.0000/iccps.2024.8819',
    abstract:
      'Demonstrates lightweight formal safety filters executing on microcontroller coprocessors that guarantee collision-free braking during telemetry blackouts.',
    bibtex: `@inproceedings{kulkarni2024runtime,
  title={Runtime Control Barrier Shields for Partitioned Autonomous Micro-Swarms},
  author={Kulkarni, Meera N. and Deshmukh, A. and Nair, P.},
  booktitle={International Conference on Cyber-Physical Systems},
  year={2024}
}`,
  },
  {
    id: 'pub-2023-1',
    year: 2023,
    type: 'Journal',
    title: 'Event-Driven Optical-Electronic Co-Design for Ultra-Low-Power Acoustic Telemetry',
    authors: 'T. Joseph, M. N. Kulkarni',
    venue: 'ACM Journal on Emerging Technologies in Computing Systems (Sample)',
    citations: 118,
    doi: '10.0000/jetc.2023.4420',
    abstract:
      'Combines sparse spike encoding with passive optical filtering to cut continuous edge sensor node power draw to under 20 milliwatts.',
    bibtex: `@article{joseph2023event,
  title={Event-Driven Optical-Electronic Co-Design for Ultra-Low-Power Acoustic Telemetry},
  author={Joseph, T. and Kulkarni, Meera N.},
  journal={ACM Journal on Emerging Technologies in Computing Systems},
  year={2023}
}`,
  },
  {
    id: 'pub-2022-1',
    year: 2022,
    type: 'Monograph',
    title: 'Foundations of Deterministic Edge & Optoelectronic Systems',
    authors: 'M. N. Kulkarni',
    venue: 'Academic Press Technical Monograph Series (Sample, 368 pp.)',
    citations: 204,
    doi: '10.0000/monograph.2022.901',
    abstract:
      'Graduate reference textbook unifying physical timing bounds, optical linear algebra primitives, and reproducible benchmark engineering.',
    bibtex: `@book{kulkarni2022foundations,
  title={Foundations of Deterministic Edge & Optoelectronic Systems},
  author={Kulkarni, Meera N.},
  publisher={Academic Press Technical Monograph Series},
  year={2022}
}`,
  },
  {
    id: 'pub-2021-1',
    year: 2021,
    type: 'Conference',
    title: 'Bounded-Jitter Time-Sensitive Scheduling Over Heterogeneous Industrial Backbones',
    authors: 'M. N. Kulkarni, K. Suryawanshi',
    venue: 'IEEE Real-Time Systems Symposium (RTSS Sample)',
    citations: 147,
    doi: '10.0000/rtss.2021.3310',
    abstract:
      'Presents a zero-drop slot synthesis algorithm achieving microsecond determinism across mixed wired-wireless factory floor topologies.',
    bibtex: `@inproceedings{kulkarni2021bounded,
  title={Bounded-Jitter Time-Sensitive Scheduling Over Heterogeneous Industrial Backbones},
  author={Kulkarni, Meera N. and Suryawanshi, K.},
  booktitle={IEEE Real-Time Systems Symposium},
  year={2021}
}`,
  },
];

export const careerAndAwardsTimeline: TimelineEntry[] = [
  {
    id: 'tl-1',
    period: '2025',
    category: 'Award',
    title: 'National Distinguished Faculty Mentor Citation (Sample)',
    organization: 'Council for Engineering Pedagogy & Innovation',
    location: 'New Delhi',
    summary:
      'Recognized for establishing open-source hardware-in-the-loop undergraduate studios and supervising 14 doctoral graduates.',
  },
  {
    id: 'tl-2',
    period: '2022 – Present',
    category: 'Appointment',
    title: 'Professor & Chair, Intelligent Computing & Photonics',
    organization: 'Sample Institute of Technology & Research',
    location: 'Pune',
    summary:
      'Directs a 24-member research group, chairs the Postgraduate Curriculum Committee, and oversees ₹32 Cr in extramural instrumentation grants.',
  },
  {
    id: 'tl-3',
    period: '2023',
    category: 'Award',
    title: 'Best Paper Award — Optical-Edge Inference Track (Sample)',
    organization: 'International Symposium on Emerging Computing Architectures',
    location: 'Singapore',
    summary:
      'Honoured for first demonstration of self-calibrating photonic tensor cores operating reliably outside temperature-stabilized cleanrooms.',
  },
  {
    id: 'tl-4',
    period: '2020',
    category: 'Milestone',
    title: 'Inauguration of Optical-Edge & Autonomy Instrumentation Lab',
    organization: 'Centre for Interdisciplinary Systems',
    location: 'Pune',
    summary:
      'Founded a shared 3,200 sq. ft. clean-bench facility supporting 60+ postgraduate and undergraduate researchers annually.',
  },
  {
    id: 'tl-5',
    period: '2016 – 2022',
    category: 'Appointment',
    title: 'Associate Professor of Computer Engineering',
    organization: 'Sample Institute of Technology & Research',
    location: 'Pune',
    summary:
      'Led core undergraduate architecture courses and established the first campus doctoral colloquium series in cyber-physical safety.',
  },
  {
    id: 'tl-6',
    period: '2011 – 2016',
    category: 'Appointment',
    title: 'Assistant Professor & Postdoctoral Visiting Fellow',
    organization: 'Applied Photonics & Embedded Labs',
    location: 'Bengaluru & Zurich (Visiting)',
    summary:
      'Conducted foundational investigations into deterministic real-time scheduling and optical waveguide fabrication tolerances.',
  },
];

export const courseResources: CourseResource[] = [
  {
    id: 'res-1',
    courseCode: 'CS 304',
    title: 'RISC-V Pipelined Core Lab Manual & Hazard Checklist',
    format: 'Study Guide (.txt)',
    updated: 'Autumn 2025',
    summary:
      'Step-by-step verification rubric for 5-stage forwarding paths, stall logic, and cycle-accurate waveform inspection.',
    filename: 'CS304_RISCV_Lab_Manual_Sample.txt',
    downloadText: `CS 304 — COMPUTER ARCHITECTURE LAB MANUAL (SAMPLE)
Instructor: Prof. (Dr.) Meera N. Kulkarni
------------------------------------------------------------
1. Objective: Verify 5-stage RV32I pipeline with data forwarding.
2. Required Testbenches: Load-use hazard, branch flush, ALU-to-ALU bypass.
3. Submission Checklist: Waveforms + CPI benchmark table + 1-page reflection.`,
  },
  {
    id: 'res-2',
    courseCode: 'CS 412',
    title: 'Real-Time Task Schedulability & WCET Worksheet',
    format: 'Problem Set (.txt)',
    updated: 'Spring 2025',
    summary:
      'Worked examples covering Liu & Layland utilization bounds, priority inversion ceilings, and jitter budgets.',
    filename: 'CS412_Schedulability_Worksheet_Sample.txt',
    downloadText: `CS 412 — REAL-TIME SCHEDULABILITY WORKSHEET (SAMPLE)
Instructor: Prof. (Dr.) Meera N. Kulkarni
------------------------------------------------------------
Problem 1: Derive response-time recurrence for 4 periodic tasks under RMS.
Problem 2: Compare Priority Inheritance vs Priority Ceiling on shared I2C bus.
Office Hours Review: Thursdays 15:30 – 17:00.`,
  },
  {
    id: 'res-3',
    courseCode: 'CS 608',
    title: 'Mach-Zehnder Interferometer Calibration Primer',
    format: 'Reference Note (.txt)',
    updated: 'Autumn 2025',
    summary:
      'Concise mathematical derivation of SVD unitary decomposition on integrated photonic meshes.',
    filename: 'CS608_Photonic_Mesh_Primer_Sample.txt',
    downloadText: `CS 608 — PHOTONIC MESH CALIBRATION PRIMER (SAMPLE)
Instructor: Prof. (Dr.) Meera N. Kulkarni
------------------------------------------------------------
Unitary Matrix Factorization: U = D * prod(T_{m,n}(theta, phi)).
Focus: Thermal crosstalk mitigation and 8-bit phase DAC quantization bounds.`,
  },
];

export const studentAnnouncements: AnnouncementItem[] = [
  {
    id: 'ann-1',
    date: '14 Dec 2025',
    audience: 'B.Tech & M.Tech',
    title: 'Spring Term Capstone & Honours Project Proposals Open',
    detail:
      'Submit two-page technical abstracts covering edge autonomy or photonic simulation before 24 December for studio bench allocation.',
  },
  {
    id: 'ann-2',
    date: '10 Dec 2025',
    audience: 'Doctoral Cohort',
    title: 'Weekly Paper Reading Colloquium Relocates to Studio 204',
    detail:
      'Thursdays 16:00–17:30 IST. This week features formal runtime verification of control barrier certificates.',
  },
  {
    id: 'ann-3',
    date: '04 Dec 2025',
    audience: 'CS 304 / CS 412',
    title: 'Extended Pre-Examination Office Hours & Lab Sign-Offs',
    detail:
      'Additional walk-in consultation windows open on Tuesday and Friday afternoons at Academic Block C, Room 312.',
  },
];

export const usefulAcademicLinks: UsefulLink[] = [
  {
    label: 'IEEE Xplore Digital Library',
    description: 'Indexed photonic and cyber-physical engineering transactions',
    url: 'https://ieeexplore.ieee.org/',
  },
  {
    label: 'ACM Digital Library',
    description: 'Systems architecture proceedings & artifact badges',
    url: 'https://dl.acm.org/',
  },
  {
    label: 'arXiv Quantitative & CS Preprints',
    description: 'Open-access preprints in hardware & robotics',
    url: 'https://arxiv.org/archive/cs',
  },
  {
    label: 'ORCID Researcher Registry',
    description: 'Persistent scholarly identifier standard',
    url: 'https://orcid.org/',
  },
];

export const contactDetails = {
  officeRoom: 'Faculty Suite 312, Block C (Photonics & Computing Wing)',
  address: 'Sample Institute of Technology & Research, Pune 412105',
  email: 'meera.kulkarni@sample-institute.edu',
  phone: '+91 (020) 2719-4820 (Sample Desk)',
  officeHours: 'Tuesday & Thursday · 15:30 – 17:00 IST (Open Student Hours)',
};
